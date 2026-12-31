from datetime import datetime, timezone
from pathlib import Path

from src.models import Config, ContentItem
from src.processing import ProfileRegistry
from src.processing.editorial import screen_items
from src.processing.filtering import apply_balanced_digest


def article(title, profile="software", summary="工具发布"):
    return ContentItem(
        id=title, title=title, url="https://example.org/news", source_type="rss",
        published_at=datetime.now(timezone.utc),
        processing={
            "classification": {"profile": profile, "method": "source_override"},
            "analysis": {"score": 8, "summary": summary, "reason": "useful"},
        },
    )


def test_daily_sections():
    cfg = Config.model_validate_json(Path("data/config.github.json").read_text(encoding="utf8"))
    registry = ProfileRegistry.from_config(cfg)
    assert cfg.collection.exclude_politics
    assert registry.digest_order(cfg.digest) == ["ai-news", "software", "finance-news", "science-news"]
    items = [article(str(i), p) for p in cfg.digest.profile_order for i in range(9)]
    result = apply_balanced_digest(items, cfg.digest)
    assert result.group_counts == {"ai-news": 5, "software": 5, "finance-news": 5, "science-news": 2}


def test_filter_source_analysis_and_generated_text():
    for title in ("美国大选", "AI export controls", "Trade sanctions", "政府采购", "GOP"):
        assert not screen_items([article(title)])
    assert not screen_items([article("盈利预测", summary="受关税影响")])
    assert not screen_items([article("股票市场", summary="exclude-politics")])
    item = article("New open source software")
    assert screen_items([item]) == [item]
    from src.models import ContentArtifact
    item.processing.artifacts["zh"] = ContentArtifact(language="zh", title="涉及外交政策")
    assert not screen_items([item])

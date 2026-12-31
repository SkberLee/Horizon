"""Conservative source and generated-text checks for the opt-in daily digest."""

import html
import re
import unicodedata
from urllib.parse import unquote

from ..models import ContentItem


_POLITICS = re.compile(
    r"政治|政党|政黨|政府|政局|政权|政權|政策|外交|选举|選舉|大选|大選|竞选|競選|"
    r"总统|總統|总理|總理|首相|议会|議會|国会|國會|国防|國防|军事|軍事|战争|戰爭|"
    r"制裁|关税|關稅|贸易战|貿易戰|监管|監管|法案|立法|央行|美联储|美聯儲|"
    r"白宫|白宮|国务院|國務院|中共|民主党|共和党|特朗普|川普|拜登|普京|习近平|"
    r"地缘|地緣|北约|北約|联合国|聯合國|俄乌|俄烏|台海|两岸|兩岸|停火|冲突|衝突|"
    r"\b(?:exclude.politics|politic\w*|geopolitic\w*|government\w*|election\w*|electoral|"
    r"president\w*|prime minister|parliament\w*|senat\w*|congress\w*|legislat\w*|"
    r"white house|democrats?|republicans?|gop|trump|biden|xi jinping|putin|"
    r"foreign policy|public policy|policymakers?|central banks?|federal reserve|fed|"
    r"regulat(?:or|ors|ion|ions|ory)|military|wars?|warfare|ceasefire|invasion|"
    r"nato|united nations|diploma(?:cy|tic|ts?)|tariffs?|sanctions?|export controls?)\b",
    re.IGNORECASE,
)


def screen_items(items: list[ContentItem]) -> list[ContentItem]:
    def eligible(item: ContentItem) -> bool:
        fields = [item.title, str(item.url), item.content or ""]
        if item.processing:
            fields.append(item.processing.model_dump_json())
        text = unicodedata.normalize("NFKC", html.unescape(unquote("\n".join(fields))))
        return not _POLITICS.search(text.replace("-", " ").replace("_", " "))

    return [item for item in items if eligible(item)]

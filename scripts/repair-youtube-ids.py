#!/usr/bin/env python3
"""
Busca IDs de vídeo substitutos no YouTube via yt-dlp e valida com oEmbed.
Uso: criar venv com `pip install yt-dlp` e rodar:
  python3 scripts/repair-youtube-ids.py
Saída: JSON em stdout com mapeamentos lesson_id -> novo_video_id
"""
from __future__ import annotations

import json
import subprocess
import sys
import urllib.error
import urllib.request
from typing import Iterable

# (lesson_id, video_id_antigo, queries em ordem de tentativa)
# Queries curtas para ytsearch1 — evitar caracteres que quebrem a shell.
REPAIRS: list[tuple[str, str, list[str]]] = [
    ("mat-9-6", "nZF6EQP7KcE", ["Professor Ferretto circunferência círculo", "circunferência geometria plana"]),
    ("mat-9-7", "L04P9RnmRfk", ["Professor Ferretto probabilidade básica", "probabilidade matemática ensino médio"]),
    ("mat-9-8", "uDGNwq1v8No", ["Professor Ferretto estatística média mediana", "estatística matemática"]),
    ("mat-9-9", "S37_O1fIFuY", ["Professor Ferretto juros simples compostos", "juros matemática financeira"]),
    ("mat-9-10", "g0bF1FBFLu8", ["Professor Ferretto sistema de equações", "sistemas lineares 2 equações"]),
    ("mat-9-11", "kNyeLfJp8HA", ["Professor Ferretto geometria espacial volume", "prismas cilindros volume"]),
    ("mat-9-12", "4mWrKpZK-Ts", ["Professor Ferretto razão e proporção", "regra de três composta"]),
    ("mat-9-13", "1GH0Yf97p0Q", ["Professor Ferretto progressão aritmética PA", "PA termo geral soma"]),
    ("port-9-4", "zXvR0KpH0ME", ["orações subordinadas português", "subordinadas substantivas adjetivas"]),
    ("port-9-5", "x_8oQZ6z5YU", ["regência verbal nominal português", "regência verbal ensino médio"]),
    ("port-9-6", "4sV0fH_kMww", ["concordância verbal casos especiais", "concordância verbal português"]),
    ("port-9-7", "v8LhKMEfHfE", ["literatura contemporânea brasileira", "pós-modernismo literatura"]),
    ("port-9-8", "Nn9jBLu5fzM", ["interpretação de texto argumentativo", "leitura texto dissertativo"]),
    ("port-9-9", "pYhSQGy-Q7A", ["colocação pronominal próclise mesóclise", "pronomes colocação"]),
    ("port-9-10", "V3U0dh-BQIM", ["semântica polissemia português", "significado palavras contexto"]),
    ("hist-9-6", "W8ycXFJ_6Qg", ["ditadura militar Brasil 1964 resumo", "regime militar Brasil educação"]),
    ("hist-9-7", "hP4V6e4XvQE", ["redemocratização Brasil Diretas Já", "constituição 1988 Brasil"]),
    ("hist-9-8", "y_0T6K9VqvU", ["descolonização África Ásia século XX", "independência África"]),
    ("hist-9-9", "s5fGRtfOTvY", ["queda muro Berlim 1989", "fim guerra fria muro"]),
    ("hist-9-10", "0LGYKwdCjGM", ["globalização mundo contemporâneo", "globalização ensino médio"]),
    ("hist-9-11", "K9xq3oHHGTQ", ["revolução Cuba Nicarágua América Latina", "movimentos revolucionários américa latina"]),
    ("hist-9-12", "Bw4MQhTSRYY", ["história Brasil República Velha", "era Vargas Brasil resumo"]),
    ("geog-9-4", "5UUbNM4bXMg", ["mudanças climáticas geografia", "aquecimento global explicação"]),
    ("geog-9-5", "KJYpfDqUjM4", ["recursos naturais geografia", "recursos naturais Brasil"]),
    ("geog-9-6", "cRrYvkkZTTg", ["blocos econômicos Mercosul UE", "integração regional"]),
    ("geog-9-7", "qJZW0wSQTFM", ["conflitos geopolíticos contemporâneos", "geografia política conflitos"]),
    ("geog-9-8", "vHZYHcfW3sQ", ["migração internacional refugiados", "imigração geografia"]),
    ("geog-9-9", "3mR5vwp4kpE", ["indústria tecnologia geografia", "nova revolução industrial"]),
    ("geog-9-10", "pJz8sKfJ2Yc", ["energia renovável solar eólica", "fontes energia renovável"]),
    ("geog-9-11", "4z9s08_X3CU", ["crescimento populacional mundo", "dinâmica populacional"]),
    ("eng-8-4", "xPlLan5N4k0", ["modal verbs English grammar", "can could may might lesson"]),
    ("eng-8-5", "HihcrKORJEI", ["English future will going to", "future forms English"]),
    ("eng-8-6", "h7K-vCAPLEU", ["relative pronouns English who which that", "relative clauses English"]),
    ("eng-8-7", "tgz-JzWbBLs", ["question tags English", "tag questions grammar"]),
    ("eng-8-8", "C5xXQJ6ko4o", ["gerunds infinitives English", "gerund infinitive verbs"]),
    ("eng-8-9", "qKCuOk2i-dM", ["comparatives superlatives English", "comparison adjectives English"]),
    ("eng-8-10", "xS0fRDXBq40", ["linking words English writing", "discourse markers English"]),
    ("eng-8-11", "7I9keAIL5aQ", ["present perfect continuous English", "present perfect continuous grammar"]),
    ("eng-8-12", "VeVSGKfVvs4", ["past perfect English grammar", "past perfect tense"]),
    ("eng-8-13", "QeTQGJr7cPU", ["used to would English grammar", "used to and would"]),
    ("eng-8-14", "kN6DVX_5e_A", ["prefixes suffixes English word formation", "affixes English"]),
    ("eng-9-4", "5hEOguWWgTk", ["phrasal verbs English common", "phrasal verbs list English"]),
    ("eng-9-5", "VKAGKs3bLBo", ["phrasal verbs English advanced", "separable phrasal verbs"]),
    ("eng-9-6", "oR3sHVZXU_s", ["English idioms expressions", "common idioms English"]),
    ("eng-9-7", "d9bK8TlKXME", ["English advanced tenses mixed", "verb tenses review English"]),
    ("eng-9-8", "t-tRkIhSg10", ["mixed conditionals English", "third second conditional mix"]),
    ("eng-9-9", "kQz-gBBxJ2g", ["collocations English", "verb noun collocations"]),
    ("eng-9-10", "3APSc5h-xE0", ["formal informal English register", "formal vs informal English"]),
    ("eng-9-11", "o2xjFFXlKaM", ["how to write essay English", "essay writing English"]),
    ("eng-9-12", "e3FUQaADNjg", ["reading strategies English", "skimming scanning reading"]),
    ("eng-9-13", "w4pO97FIY04", ["English pronunciation practice", "pronunciation American English"]),
    ("eng-9-14", "5x8d6_R-d_A", ["false friends English Portuguese", "false cognates"]),
    ("eng-9-15", "LMkKCTaUlK0", ["British American English differences", "UK US English differences"]),
    ("eng-9-16", "kkU0_Ga2PnU", ["business English basics", "business English vocabulary"]),
    ("eng-9-17", "JqHiQ79ZsGU", ["English conversation practice", "speaking English fluency"]),
    ("cie-6-1", "C_0-qm48IKs", ["método científico ciências", "etapas método científico"]),
    ("cie-6-2", "FgTkXS-4ICY", ["células estrutura aula ciências", "célula animal vegetal"]),
    ("cie-6-3", "dP94M3GJwME", ["água para vida ciências", "importância água seres vivos"]),
    ("cie-6-4", "jN0MkUuBWcc", ["nutrição alimentação saudável ciências", "nutrientes alimentos"]),
    ("cie-6-5", "d3z9OhhAR1I", ["sistema digestório humano", "digestão aula"]),
    ("cie-6-6", "K_qqPFnQ5LA", ["sistema respiratório humano", "respiração pulmões"]),
    ("cie-6-7", "bUW8d_L1O8U", ["sistema circulatório coração sangue", "circulação sanguínea"]),
    ("cie-6-8", "tnLgPpZHoJs", ["tipos de solo rochas ciências", "solo formação rochas"]),
    ("cie-7-1", "RjzXvwUXULE", ["invertebrados animais ciências", "filos invertebrados"]),
    ("cie-7-2", "eAFYgN0jqQU", ["vertebrados peixes anfíbios répteis", "cordados vertebrados"]),
    ("cie-7-3", "m7MbVTi0rYg", ["reino vegetal plantas ciências", "partes da planta"]),
    ("cie-7-4", "Sej4lTNZfk4", ["fotossíntese explicação", "fotossíntese passo a passo"]),
    ("cie-7-5", "k7FUg_aLbYY", ["ecologia ecossistema bioma", "níveis ecológicos"]),
    ("cie-7-6", "YNiOzIzx1BI", ["cadeia alimentar teia alimentar", "cadeias tróficas"]),
    ("cie-7-7", "zJ_F1ThuJo4", ["relações ecológicas mutualismo predação", "harmonismo ecologia"]),
    ("cie-7-8", "xQtH0VXBrz8", ["poluição ambiental tipos", "poluição ar água solo"]),
    ("cie-8-1", "yqBjLVibv9Q", ["movimento física cinemática", "MRU física básica"]),
    ("cie-8-2", "wPTnBm2RV9c", ["leis de Newton explicação", "dinâmica forças newton"]),
    ("cie-8-3", "VGIoMZg2gpI", ["formas de energia física", "energia cinética potencial"]),
    ("cie-8-4", "q-2B9Jq2o6k", ["calor temperatura física", "transferência calor"]),
    ("cie-8-5", "9jZNCxKF8sw", ["ondas som luz física", "propriedades ondas"]),
    ("cie-8-6", "RlSqRjW02L0", ["eletricidade corrente elétrica", "circuitos elétricos básicos"]),
    ("cie-8-7", "3XGl_WuIbkE", ["magnetismo ímãs campo magnético", "magnetismo física"]),
    ("cie-8-8", "e7EEhPBQlV8", ["sistema nervoso humano", "neurônios cérebro"]),
    ("cie-9-1", "TYDKfD8F7gE", ["átomos estrutura matéria química", "modelos atômicos"]),
    ("cie-9-2", "HFqkx_rkTRg", ["tabela periódica aula química", "tabela periódica organização"]),
    ("cie-9-3", "Bg9f1Zq4VNs", ["ligações químicas iônica covalente", "tipos ligação"]),
    ("cie-9-4", "CqY72fWRaHw", ["reações químicas balanceamento", "equações químicas"]),
    ("cie-9-5", "dsjXKB_zIPg", ["genética DNA genes introdução", "DNA e cromossomos"]),
    ("cie-9-6", "39wy9PFUx0k", ["leis de Mendel genética", "cruzamentos genética"]),
    ("cie-9-7", "NZBgudNeIw0", ["evolução das espécies Darwin", "seleção natural evolução"]),
    ("cie-9-8", "W4mLnfTlBCY", ["sistema solar universo astronomia", "planetas sistema solar"]),
    ("cie-9-9", "8yy7j-DFJqU", ["radioatividade física nuclear", "radiação alfa beta"]),
    ("cie-9-10", "N4IfYx6Zrfg", ["biotecnologia DNA recombinante", "engenharia genética básica"]),
]


def oembed_ok(vid: str) -> bool:
    url = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={vid}&format=json"
    try:
        with urllib.request.urlopen(url, timeout=20) as r:
            return r.status == 200
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, OSError):
        return False


def yt_search(yt_dlp: str, query: str) -> str | None:
    try:
        out = subprocess.check_output(
            [yt_dlp, f"ytsearch1:{query}", "--get-id", "--no-warnings"],
            stderr=subprocess.DEVNULL,
            text=True,
            timeout=120,
        )
        line = out.strip().split("\n", 1)[0].strip()
        return line or None
    except (subprocess.CalledProcessError, subprocess.TimeoutExpired, FileNotFoundError):
        return None


def main(argv: Iterable[str]) -> int:
    yt_dlp = argv[1] if len(argv) > 1 else "yt-dlp"
    results: dict[str, dict[str, str]] = {}
    failed: list[str] = []

    for lesson_id, old_id, queries in REPAIRS:
        new_id = None
        used_q = None
        for q in queries:
            cand = yt_search(yt_dlp, q)
            if cand and cand != old_id and oembed_ok(cand):
                new_id = cand
                used_q = q
                break
        if new_id:
            results[lesson_id] = {"old": old_id, "new": new_id, "query": used_q or ""}
        else:
            failed.append(lesson_id)

    print(json.dumps({"ok": results, "failed": failed}, ensure_ascii=False, indent=2))
    return 0 if not failed else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))

#!/usr/bin/env python3
"""2차시 활동지(가·나·다) HTML 생성기.
사용: python3 worksheet/build.py  →  worksheet/html/*.html 생성
      node worksheet/render.js   →  PDF 인쇄 + 쪽 높이 검사
그림은 assets/img/<ID>.png 가 있으면 넣고, 없으면 [ID] 태그 자리로 둔다."""
import os, calendar

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "assets", "img")
OUT = os.path.join(ROOT, "worksheet", "html")
os.makedirs(OUT, exist_ok=True)

NAMES = {"I01": "장갑", "I02": "목도리", "I03": "털모자", "I04": "패딩", "I05": "부츠", "I06": "반팔 티셔츠",
         "I07": "샌들", "I09": "붕어빵", "I10": "군고구마", "I12": "코코아", "I21": "호빵", "I22": "선물 상자",
         "C06": "눈사람", "A01": "눈사람 만들기", "A02": "썰매 타기", "A03": "눈싸움", "L01": "스노우볼 색칠 도안"}


def img(id_, cls="box169", fit="contain"):
    """16:9 박스 안에 그림. 파일이 없으면 태그 자리."""
    p = os.path.join(IMG, id_ + ".png")
    if os.path.exists(p):
        return f'<div class="{cls}" style="background:url(../../assets/img/{id_}.png) center/{fit} no-repeat"></div>'
    return f'<div class="{cls} tag"><span>[{id_}]<br>{NAMES.get(id_, "")}</span></div>'


SVG = {
    "hot": '<svg viewBox="0 0 100 100"><g stroke="#333" stroke-width="3" stroke-linecap="round">' + "".join(
        f'<line x1="40" y1="8" x2="40" y2="17" transform="rotate({a} 40 40)"/>' for a in range(0, 360, 45)) +
        '</g><circle cx="40" cy="40" r="17" fill="#fff" stroke="#333" stroke-width="3"/><path d="M76 52c-6 10-9 15-9 20a9 9 0 0 0 18 0c0-5-3-10-9-20z" fill="#fff" stroke="#333" stroke-width="3"/></svg>',
    "snow": '<svg viewBox="0 0 100 100"><g stroke="#333" stroke-width="4" stroke-linecap="round">' + "".join(
        f'<line x1="50" y1="12" x2="50" y2="88" transform="rotate({a} 50 50)"/>' for a in (0, 60, 120)) + "".join(
        f'<path d="M41 22l9 9l9-9" fill="none" transform="rotate({a} 50 50)"/>' for a in range(0, 360, 60)) + '</g></svg>',
    "flower": '<svg viewBox="0 0 100 100"><g fill="#fff" stroke="#333" stroke-width="3">' + "".join(
        f'<ellipse cx="50" cy="28" rx="11" ry="16" transform="rotate({a} 50 46)"/>' for a in range(0, 360, 72)) +
        '<circle cx="50" cy="46" r="9"/></g><path d="M50 62v30M50 80q-12-4-16-14M50 84q12-4 16-14" fill="none" stroke="#333" stroke-width="3"/></svg>',
}


def thermo(t):
    """온도계 그림 (t = 표시 온도). 흑백 인쇄용 선화."""
    lvl = {30: 18, 15: 40, 0: 62}[t]
    return (f'<svg viewBox="0 0 60 120" class="thermo"><rect x="22" y="6" width="16" height="86" rx="8" fill="#fff" stroke="#333" stroke-width="3"/>'
            f'<circle cx="30" cy="102" r="13" fill="#888" stroke="#333" stroke-width="3"/><rect x="26" y="{lvl}" width="8" height="{96-lvl}" fill="#888"/>'
            + "".join(f'<line x1="38" y1="{y}" x2="44" y2="{y}" stroke="#333" stroke-width="2"/>' for y in (18, 40, 62, 84)) + '</svg>')


def head(title):
    return (f'<div class="head"><div class="t">{title}</div>'
            '<div class="hinfo">(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)학년 &nbsp;(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)반 &nbsp; 이름: <span class="nline"></span></div></div>')


def q(n, text, body, note=""):
    nt = f'<div class="tnote">교사용: {note}</div>' if note else ""
    return f'<section class="q"><div class="qt"><span class="qn">{n}</span>{text}</div><div class="qb">{body}</div>{nt}</section>'


def ptitle(t, sub=""):
    return f'<div class="ptitle">{t}<small>{sub}</small></div>'


def calendar_html(lv):
    weeks = calendar.Calendar(firstweekday=6).monthdayscalendar(2026, 12)
    h = '<table class="cal"><caption>2026년 12월</caption><tr>' + "".join(
        f'<th class="{c}">{d}</th>' for d, c in zip("일월화수목금토", ["sun", "", "", "", "", "", "sat"])) + "</tr>"
    for w in weeks:
        h += "<tr>"
        for i, d in enumerate(w):
            cls = "sun" if i == 0 else "sat" if i == 6 else ""
            if d == 25 and lv == "da":
                h += f'<td class="{cls} slotcell"><div class="sticker-slot"><span>25</span></div></td>'
            else:
                h += f'<td class="{cls}">{d or ""}</td>'
        h += "</tr>"
    return h + "</table>"


def ox_table(items):
    rows = "".join(
        f'<div class="oxrow"><div class="oxpic">{img(i, "box169 sm")}</div><div class="label">{NAMES[i]}</div>'
        f'<div class="oxcell"><div class="oxbox">○</div></div><div class="oxcell"><div class="oxbox">✕</div></div></div>' for i in items)
    return ('<div class="oxtable"><div class="oxrow oxh"><div class="oxpic"></div><div class="label"></div>'
            '<div class="oxcell oxhead">○<small>네</small></div><div class="oxcell oxhead">✕<small>아니요</small></div></div>' + rows + "</div>")


def choice_cards(opts, big=False):
    cls = "choices big" if big else "choices"
    return f'<div class="{cls}">' + "".join(f'<div class="choice"><div class="cpic">{p}</div><div class="clab">{lab}</div></div>' for p, lab in opts) + "</div>"


def page(content, cls=""):
    return f'<div class="page {cls}">{content}</div>'


def build(lv):
    L = {"ga": "가", "na": "나", "da": "다"}[lv]
    P = []
    # ---------- 1쪽 겨울은 어떤 계절? ----------
    c = head("포근이와 함께 알아보는 겨울") + ptitle("1. 겨울은 어떤 계절일까요?", "날씨 · 온도")
    if lv == "da":
        opts = [(SVG["hot"], "더워요"), (SVG["snow"], "추워요")]
    else:
        opts = [(SVG["hot"], "더워요"), (SVG["snow"], "추워요"), (SVG["flower"], "꽃이 펴요")]
    c += q(1, "겨울 날씨 그림 하나에 ○ 하세요.", choice_cards(opts, lv == "da"))
    if lv == "da":
        t_opts = [(thermo(30), "30℃"), (thermo(0), "0℃")]
    else:
        t_opts = [(thermo(30), "30℃"), (thermo(15), "15℃"), (thermo(0), "0℃")]
    c += q(2, "물이 꽁꽁 얼어 얼음이 되는 온도 하나에 ○ 하세요.", choice_cards(t_opts, lv == "da"),
           "1차시 '온도를 내려 보세요' 화면과 연결. 0℃보다 낮으면 '영하'라고 함께 말해 주세요.")
    P.append(page(c))
    # ---------- 2쪽 겨울 옷 ----------
    c = ptitle("2. 포근이의 겨울 옷", "옷차림")
    items = ["I01", "I06"] if lv == "da" else ["I01", "I06", "I02", "I07"]
    c += q(3, "겨울에 입는 옷이면 ○, 아니면 ✕ <b>한 곳만</b> 칠하세요.", ox_table(items),
           "두 칸 모두 칠했거나 비운 줄은 오답이 아니라 미응답으로 보고 말로 다시 물어 주세요.")
    if lv == "da":
        body = '<div class="pastepair">' + "".join(
            f'<div class="pp">{img(i, "box169 scene")}<div class="arrow">→</div><div class="slot scene"><span>같은 그림<br>카드 붙이기</span></div></div>' for i in ["I03", "I05"]) + "</div>"
        c += q(4, "같은 그림 카드를 옆 칸에 붙이세요.", body, "붙임자료 문항 4 카드(털모자·부츠·샌들) — 샌들은 섞어 둔 카드입니다.")
    else:
        left = [("I03", "dot-r"), ("I04", "dot-b"), ("I05", "dot-g")]
        right = [("부츠", "sh-circle"), ("털모자", "sh-tri"), ("패딩", "sh-square")]
        body = '<div class="match"><div class="mcol">' + "".join(
            f'<div class="mrow">{img(i, "box169 mpic")}<i class="dot {d}"></i></div>' for i, d in left) + '</div><div class="mcol r">' + "".join(
            f'<div class="mrow"><i class="dot {s}"></i><div class="mword">{w}</div></div>' for w, s in right) + "</div></div>"
        c += q(4, "그림과 이름을 점과 점으로 이으세요.", body,
               "빨강-털모자 / 파랑-패딩 / 초록-부츠 · 동그라미-부츠 / 세모-털모자 / 네모-패딩")
    P.append(page(c))
    # ---------- 3쪽 겨울 행사와 낱말 ----------
    c = ptitle("3. 겨울 행사와 겨울 낱말", "크리스마스 · 낱말")
    if lv == "da":
        c += q(5, "12월 25일 크리스마스 칸에 선물 스티커를 붙이세요.", calendar_html(lv), "붙임자료 문항 5 선물 스티커")
    else:
        c += q(5, "달력에서 크리스마스(12월 25일)를 찾아 ○ 하세요.", calendar_html(lv),
               "22일 동지(팥죽), 31일 한 해의 마지막 날도 함께 짚어 주세요.")
    words = [("C06", "눈사람"), ("I09", "붕어빵"), ("I01", "장갑")]
    if lv == "da":
        body = "".join(f'<div class="wq">{img(i, "box169 wpic")}<div class="slot word"><span>낱말 카드 붙이기</span></div></div>' for i, w in [words[0], words[2]])
        c += q(6, "그림에 맞는 낱말 카드를 붙이세요.", body, "붙임자료 문항 6 낱말 카드 2장")
    else:
        box = (lambda ch: f'<div class="lbox"><span class="trace">{ch}</span></div>') if lv == "na" else (lambda ch: '<div class="lbox"></div>')
        bogi = '' if lv == "na" else '<div class="bogi">보기 &nbsp; 장갑 &nbsp;·&nbsp; 눈사람 &nbsp;·&nbsp; 붕어빵</div>'
        body = bogi + "".join(f'<div class="wq">{img(i, "box169 wpic")}<div class="letters">{"".join(box(ch) for ch in w)}</div></div>' for i, w in words)
        c += q(6, "그림을 보고 칸에 한 글자씩 쓰세요." if lv == "ga" else "그림을 보고 칸의 점선 글자를 따라 쓰세요.", body)
    P.append(page(c))
    # ---------- 4쪽 나의 겨울 소원 ----------
    c = ptitle("4. 나의 겨울 소원", "음식 · 하고 싶은 일")
    c += q(7, "겨울에 먹고 싶은 음식 카드를 하나 골라 접시에 붙이세요.",
           '<div class="plate"><div class="slot scene"><span>음식 카드 붙이기</span></div></div>',
           "붙임자료 문항 7 음식 카드" + (" 2장(붕어빵·코코아)" if lv == "da" else " 4장(붕어빵·군고구마·호빵·코코아)"))
    acts = [("A01", "눈사람 만들기"), ("A02", "썰매 타기"), ("A03", "눈싸움")]
    if lv == "ga":
        body = choice_cards([(img(i, "box169 cimg"), n) for i, n in acts]) + \
            '<div class="sentence">나는 겨울에 <span class="wline"></span> 하고 싶어요.</div>'
        c += q(8, "보기 그림을 보고 문장을 완성하세요.", body)
    elif lv == "na":
        body = "".join(f'<div class="trow">{img(i, "box169 tpic")}<div class="tsent">나는 겨울에 <span class="tbox"><span class="trace">{n}</span></span> 하고 싶어요.</div></div>' for i, n in acts)
        c += q(8, "하고 싶은 일 <b>하나만</b> 골라 점선을 따라 쓰세요.", body)
    else:
        body = '<div class="sentence da">나는 겨울에 <span class="slot scene inl"><span>그림 카드 붙이기</span></span> 하고 싶어요.</div>'
        c += q(8, "하고 싶은 일 그림 카드를 하나 골라 붙이세요.", body, "붙임자료 문항 8 카드 2장(눈사람 만들기·썰매 타기)")
    P.append(page(c))
    # ---------- 5쪽 선택 활동 ----------
    c = ptitle("5. 행복한 겨울 이야기 <span class='opt'>선택 활동</span>", "꾸미기")
    c += ('<div class="qt" style="margin-top:4mm">가운데 동그라미에 내 사진이나 그림을 붙이고, 리본에 이름을 쓰고 색칠하세요.</div>'
          f'<div class="colorbox">{img("L01", "sq", "contain")}</div>'
          '<div class="tnote">교사용: 빨리 끝낸 학생 또는 가정 연계 활동. 다 수준은 이름 스티커를 붙여도 됩니다.</div>')
    P.append(page(c))
    # ---------- 붙임자료 ----------
    c = '<div class="cardhead"><div class="t">붙임자료</div><div class="hinfo">이름: <span class="nline"></span></div></div>'
    who = "교사가 미리 오려 둡니다." if lv == "da" else "점선을 따라 오려 쓰세요."
    c += f'<div class="tnote" style="margin:0 0 4mm">{who}</div>'

    def cards(title, ids, kind="scene"):
        inner = ""
        for i in ids:
            if kind == "word":
                inner += f'<div class="cut word wordcard">{img(i, "box169 wico")}<b>{NAMES[i]}</b></div>'
            elif kind == "sticker":
                inner += f'<div class="cut sticker">{img(i, "sq")}</div>'
            else:
                inner += f'<div class="cut scene">{img(i, "box169 fill")}<em>{NAMES[i]}</em></div>'
        return f'<div class="cutsec"><div class="cuttitle">✂ {title}</div><div class="cutgrid">{inner}</div></div>'
    if lv == "da":
        c += cards("문항 4 · 그림 카드", ["I03", "I05", "I07"])
        c += cards("문항 5 · 선물 스티커", ["I22"], "sticker")
        c += cards("문항 6 · 낱말 카드", ["C06", "I01"], "word")
        c += cards("문항 7 · 음식 카드", ["I09", "I12"])
        c += cards("문항 8 · 하고 싶은 일 카드", ["A01", "A02"])
    else:
        c += cards("문항 7 · 음식 카드 (하나만 골라 붙여요)", ["I09", "I10", "I21", "I12"])
    P.append(page(c, "cards"))
    html = f'''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>2차시 활동지 {L}용</title>
<link rel="stylesheet" href="../../shared/fonts/noto-sans-kr/noto-sans-kr.css">
<link rel="stylesheet" href="../../shared/fonts/jua/jua.css">
<link rel="stylesheet" href="../ws.css"></head><body class="lv-{lv}">
{"".join(P)}</body></html>'''
    open(os.path.join(OUT, f"{lv}.html"), "w").write(html)


for lv in ("ga", "na", "da"):
    build(lv)
print("built", OUT)

# -*- coding: utf-8 -*-
"""
간판(또는 물체)이 꺼진 그림 + 켜진 그림 두 장과 영역 좌표(JSON)로
층마다 / 단계마다 따로 켜지는 SVG 첫 화면 조각을 만든다.

사용:
  python build_svg_hero.py regions.json > hero_svg.html

regions.json 예시는 references/regions_example.json 참고.
  - size: [폭, 높이]  (그림 원본 픽셀)
  - off / on: 꺼진 그림, 켜진 그림 경로 (홈페이지 기준 상대 경로)
  - shapes: 이름 → 다각형 "x,y x,y ..." 또는 사각형 [x, y, w, h]
  - lights: 켜지는 조각 목록 [{id, show: [모양들], hide: [빼낼 모양들], clip: 모양(선택)}]
    · 테두리만 먼저 켜기 = show:["den"], hide:["denIn"]
    · 글자 하나씩 켜기   = show:[[x,y,w,h]], clip:"denIn"
  - night_hide: 밤 전환 층에서 빼 둘 모양(간판 자리) — 간판은 켜질 때만 밝아지게
"""
import json, sys


def shape_svg(s, shapes, fill):
    if isinstance(s, str):
        v = shapes[s]
    else:
        v = s
    if isinstance(v, list):
        x, y, w, h = v
        return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/>'
    return f'<polygon points="{v}" fill="{fill}"/>'


def main(path):
    cfg = json.load(open(path, encoding='utf-8'))
    W, H = cfg['size']
    shapes = cfg['shapes']
    on, off = cfg['on'], cfg['off']
    defs, groups = [], []

    hide = ''.join(shape_svg(s, shapes, '#000') for s in cfg.get('night_hide', []))
    defs.append(f'<mask id="m-night" maskUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}">'
                f'<rect width="{W}" height="{H}" fill="#fff"/>{hide}</mask>')
    signs = ''.join(shape_svg(s, shapes, '#fff') for s in cfg.get('night_hide', []))
    defs.append(f'<mask id="m-signs">{signs}</mask>')

    clips = set()
    for L in cfg['lights']:
        body = ''.join(shape_svg(s, shapes, '#fff') for s in L['show'])
        body += ''.join(shape_svg(s, shapes, '#000') for s in L.get('hide', []))
        defs.append(f'<mask id="m-{L["id"]}">{body}</mask>')
        clip = ''
        if L.get('clip'):
            cid = 'c-' + L['clip']
            if cid not in clips:
                defs.append(f'<clipPath id="{cid}">{shape_svg(L["clip"], shapes, "#fff")}</clipPath>')
                clips.add(cid)
            clip = f' clip-path="url(#{cid})"'
        groups.append(f'<g class="lt" data-l="{L["id"]}" mask="url(#m-{L["id"]})"{clip}>'
                      f'<image href="{on}" width="{W}" height="{H}"/></g>')

    print(f'''<svg class="bld" id="bld" viewBox="0 0 {W} {H}" aria-hidden="true" style="width:{W}px;height:{H}px">
  <defs>
    {"".join(defs)}
  </defs>
  <image href="{off}" width="{W}" height="{H}"/>
  <g class="night" mask="url(#m-night)"><image href="{on}" width="{W}" height="{H}"/></g>
  <rect class="dim" width="{W}" height="{H}" mask="url(#m-signs)"/>
  {"".join(groups)}
</svg>''')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main(sys.argv[1])

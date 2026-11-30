from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.svgLib.path import parse_path

base=Path(__file__).resolve().parent.parent; r=base/'routes'; a=r/'assets'
CONFIG={
'a':dict(name='The Evidence',idea='Make every handoff visible.',essence='Proof in plain sight',ink='#102631',paper='#F5F4EF',primary='#BDEBE5',secondary='#C4E6B9',spot='#FF9A73',font=str(a/'a-display.ttf'),fontname='Barlow',fontweight=700,word='plex',mark='M15 17H73V34H33V86H73V103H15Z M85 17H103V47H85Z M84 57H104V103H84V84H93V75H84Z M48 51H68V69H48Z',markstory='An event remains framed even as it changes hands. The open right edge and square witness distinguish movement from proof.',lead='Every handoff.\nAccounted for.',sub='Plex gives each webhook a visible path from receipt to destination.',tone='Documentary, exact, composed',motif='The witness frame',wordnote='Barlow’s compact forms are cut with an open, framed x. It has more character than a plain typed name.',hazard='At tiny sizes the frame can resemble a UI control. Keep the standalone mark for contexts with brand recognition; use the full signature elsewhere.',strength='Naturally supports attempt histories, payloads and operational trust.',cta='Inspect an event'),
'b':dict(name='The Switchboard',idea='Routes are a system you can shape.',essence='Many paths, one clear view',ink='#14223B',paper='#F2F6FB',primary='#FF805B',secondary='#A1D9E4',spot='#E4E9F0',font=str(a/'b-display.ttf'),fontname='Geist',fontweight=800,word='PLEX',mark='M14 14H51V32H32V51H14Z M69 14H106V51H88V32H69Z M14 69H32V88H51V106H14Z M69 88H88V69H106V106H69Z M45 45H75V75H45Z',markstory='Four channels point toward a controllable centre. The central port is a decision point, not a decorative spark.',lead='See the whole route.\nChange what happens.',sub='From source to rule to destination, the system stays readable.',tone='Architectural, capable, legible',motif='The port grid',wordnote='Squared letter spacing and the custom split X connect the name to the routing grid.',hazard='A grid alone is familiar. Preserve the distinctive offset port and use the full topology across layouts.',strength='Strongest organizing system for inbound, forwarding and outbound configuration.',cta='Build a route'),
'c':dict(name='The Live Line',idea='Infrastructure that stays in motion.',essence='A pulse you can follow',ink='#221E3E',paper='#FBF8F2',primary='#BD79F1',secondary='#A6E3D7',spot='#FFC77A',font=str(a/'c-display.ttf'),fontname='Bricolage Grotesque',fontweight=800,word='plex',mark='M15 18C39 18 46 42 59 51C72 60 79 84 105 84V105C69 105 61 75 48 67C35 58 31 39 15 39Z M105 18C81 18 74 42 61 51C48 60 41 84 15 84V105C51 105 59 75 72 67C85 58 89 39 105 39Z',markstory='Two fluid routes cross without becoming an arrow. The crossing is a handoff; each line remains visible.',lead='Every signal\nhas a story.',sub='Follow it in. Send it onward. See where it lands.',tone='Expressive, alert, assured',motif='The crossing line',wordnote='An expressive lower-case wordmark uses a custom crossing x that echoes the separate mark.',hazard='Energetic art must stop at the edge of task UI. Keep payloads, failure states and timestamps quiet.',strength='Most distinctive public presence; still has a disciplined operational side.',cta='Follow the signal'),
}

def glyph_outline(ft, name, x, y, scale):
 gs=ft.getGlyphSet(); pen=SVGPathPen(gs); tr=TransformPen(pen,(scale,0,0,-scale,x,y));gs[name].draw(tr);return pen.getCommands()

def outlined_word(path,word,weight,fill,out,mark=None):
 ft=TTFont(path)
 if 'fvar' in ft: ft=instantiateVariableFont(ft,{'wght':weight},inplace=False)
 gs=ft.getGlyphSet(); cmap=ft.getBestCmap(); up=ft['head'].unitsPerEm; scale=122/up; x=0; parts=[]
 for char in word[:-1]:
  name=cmap[ord(char)]; parts.append(f'<path d="{glyph_outline(ft,name,x,118,scale)}"/>');x+=ft['hmtx'][name][0]*scale-3
 # Replace x/X with authored split arms to make wordmark bespoke.
 x+=8
 # Four cut limbs around a central diamond: coordinates in wordmark units.
 custom=f'M{x:.1f} 37 L{x+19:.1f} 37 L{x+37:.1f} 65 L{x+19:.1f} 65 Z M{x+71:.1f} 37 L{x+91:.1f} 37 L{x+72:.1f} 66 L{x+54:.1f} 66 Z M{x+20:.1f} 75 L{x+39:.1f} 75 L{x+18:.1f} 111 L{x-2:.1f} 111 Z M{x+54:.1f} 75 L{x+73:.1f} 75 L{x+94:.1f} 111 L{x+74:.1f} 111 Z'
 if mark:
  markpen=SVGPathPen(None); parse_path(mark,TransformPen(markpen,(0.78,0,0,0.78,x,22))); custom=markpen.getCommands()
 parts.append(f'<path d="{custom}"/>');width=x+103
 out.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:.1f} 135" fill="{fill}">'+''.join(parts)+'</svg>')

for k,d in CONFIG.items():
 # Font files are bundled beside the exploration. Preserve them during rebuild.
 assert Path(d['font']).exists(), d['font']
 mark=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="{d["ink"]}"><path d="{d["mark"]}"/></svg>'
 (a/f'{k}-mark.svg').write_text(mark)
 (a/f'{k}-mark-mono.svg').write_text(mark.replace(d['ink'],'#000000'))
 outlined_word(d['font'],d['word'],d['fontweight'],d['ink'],a/f'{k}-wordmark.svg',d['mark'] if k=='c' else None)
print('artwork built')

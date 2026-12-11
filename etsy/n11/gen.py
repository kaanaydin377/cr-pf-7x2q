import json
DET_T = """SIZES
8x10, 11x14, 12x16, 16x20, 18x24, 20x30, 24x32 and 24x36 in (20x25 to 61x91 cm). Choose yours from the menu. The first photo shows the 24x32 in size above a 220 cm sofa.

DETAILS
- Matte, glare-free canvas with rich color
- 1.25" wooden frame with black wrapped edges
- Arrives ready to hang
- Made to order, free shipping
- Arrived damaged? Send us a photo and we will replace it

ABOUT THE DESIGN
Original CRDistrict design, made with the help of AI image tools and finished by hand. No real person, team or brand is shown. Colors may vary slightly between screen and canvas.

CRDistrict, discipline you can see."""

T = {
 "biggerone": dict(t="Lion Cub Canvas Wall Art, A Bigger One Someday Quote, Beige Textured Painting Print",
   q="A Bigger One Someday.",
   s="A small lion cub peeks over the hood of a cream classic car, painted with thick palette-knife texture in warm beige and deep brown. A quiet reminder that every big dream starts small.",
   gift="A thoughtful gift for a dreamer, a new business owner or anyone working toward their first big win.",
   g=["lion cub poster","lion wall art","dream big poster","ambition quote art","beige wall decor","textured art print","classic car art","office wall art","motivational canvas","entrepreneur gift","boys room decor","neutral wall art","living room canvas"]),
 "hungerfear": dict(t="Tiger Canvas Wall Art, Hunger Over Fear Quote, Dark Roaring Tiger Painting Print",
   q="Hunger Over Fear.",
   s="A roaring tiger in bold orange and white brush strokes on a dark textured background, with a handwritten script quote above. Raw energy for the room where you train, work or plan.",
   gift="A strong gift for an athlete, a fighter or anyone who chooses hunger over fear.",
   g=["tiger poster","roaring tiger art","tiger wall decor","hunger over fear","gym wall art","motivational canvas","dark animal art","office wall art","man cave decor","mindset quote art","entrepreneur gift","hustle poster","boxing gym decor"]),
 "ambition": dict(t="Ambition Canvas Wall Art, Lone Snowboarder Storm Print, Dark Minimal Mountain Poster",
   q="ambition.",
   s="A lone snowboarder walks into a dark snowstorm on a frozen ridge, with one red word glowing above. Minimal, cold and focused.",
   gift="A great gift for a snowboarder, a climber or anyone chasing a goal nobody else can see yet.",
   g=["ambition poster","snowboard wall art","mountain poster","minimalist quote","dark wall decor","winter sports art","motivational canvas","office wall art","adventure poster","snowboarder gift","red text poster","mindset quote art","man cave decor"]),
 "nothingheld": dict(t="Flying Classic Car Canvas Wall Art, Nothing Held Me Back Quote, Sunset Sky Print",
   q="nothing held me back",
   s="A vintage orange car bursts through a trail of glowing clouds high above a sunset sky. Surreal, warm and full of motion.",
   gift="A fun gift for a car lover, a dreamer or anyone who just broke through a hard season.",
   g=["classic car poster","vintage car art","sky wall art","sunset cloud print","surreal car art","motivational canvas","car lover gift","garage wall decor","aesthetic poster","retro car decor","dream big poster","teen room decor","mindset quote art"]),
 "burnships": dict(t="Burn the Ships Canvas Wall Art, Warrior Oil Painting Print, Commitment Quote Poster",
   q="If you are so sure, then burn the ships.",
   s="A lone warrior stands on a stormy shore and watches his ship burn on the water, painted in a classic oil style with warm smoke and fire. No way back, only forward.",
   gift="A meaningful gift for a founder, a student or anyone who just went all in.",
   g=["burn the ships","warrior wall art","oil painting print","burning ship art","stoic wall art","motivational canvas","office wall art","man cave decor","entrepreneur gift","discipline quote","vintage sea art","mindset quote art","dark academia art"]),
 "inpeace": dict(t="Cowboy Canvas Wall Art, Psalm Bible Verse Print, Western Desert Horse Poster",
   q="In peace I will lie down and sleep, for you alone, Lord, make me dwell in safety. Psalm 4:8",
   s="A cowboy rides a dark horse through a sunlit desert with a tall cactus behind him, and the verse is handwritten on a warm sun circle. Calm, rustic and full of faith.",
   gift="A peaceful gift for a cowboy at heart, a horse lover or a Christian home.",
   g=["cowboy wall art","western decor","bible verse art","christian wall art","psalm 4 8","horse wall art","desert poster","ranch decor","cowboy gift","scripture canvas","rustic wall decor","southwestern art","faith home decor"]),
 "itsmyturn": dict(t="Black Leopard Canvas Wall Art, Its My Turn Quote, Dark Diamond Chain Animal Print",
   q="It's my turn",
   s="A black leopard with ice blue eyes stares straight at you, wearing a heavy diamond chain, on a deep black background with a dark red quote above. Bold, luxurious and hungry.",
   gift="A bold gift for a hustler, a fighter or anyone ready for their moment.",
   g=["black leopard art","black jaguar poster","dark animal art","luxury wall decor","diamond chain art","its my turn","motivational canvas","hustle poster","man cave decor","gym wall art","office wall art","bold wall decor","street art poster"]),
 "lookedaway": dict(t="Penguin Canvas Wall Art, The One That Looked the Other Way, Blue Print",
   q="The one that looked the other way...",
   s="A huge crowd of penguins marches one way through a blue snowstorm while one penguin turns and walks alone in the other direction. Quiet, cold and brave.",
   gift="A thoughtful gift for a founder, a creative or anyone who chose their own path.",
   g=["penguin poster","penguin wall art","blue wall decor","be different poster","nonconformist art","snow wall art","motivational canvas","office wall art","minimalist poster","arctic art print","mindset quote art","entrepreneur gift","think different art"]),
 "strongsurvive": dict(t="Crocodile Canvas Wall Art, Only the Strong Survive Quote, Dark Textured Animal Print",
   q="Only the Strong Survive.",
   s="A crocodile seen from above, in pale scales against dark swirling water, with its shadow beneath it and a clean gold quote beside it. Calm, patient and dangerous.",
   gift="A strong gift for an athlete, a soldier or anyone who never quits.",
   g=["crocodile poster","alligator wall art","only the strong","survival quote art","dark wall decor","gym wall art","motivational canvas","man cave decor","office wall art","reptile art print","hustle poster","mindset quote art","entrepreneur gift"]),
}
out = {}
for k, v in T.items():
    seg1 = v["t"].split(",")[0]
    d = f'{seg1} with the quote "{v["q"]}"\n\n{v["s"]}\n\nGREAT FOR\n{v["gift"]} Looks right in a home gym, office, bedroom or dorm.\n\n{DET_T}'
    out[k] = dict(k="tablo", t=v["t"], d=d, g=v["g"])

G = {
 "itsmyturn": dict(n="Black Leopard", q="It's My Turn", s="A black leopard with ice blue eyes and a diamond chain, printed large on the back and fading softly into the fabric, with a small CRDISTRICT line below.", kw=["black leopard","its my turn","dark animal"]),
 "hungerfear": dict(n="Tiger", q="Hunger Over Fear", s="A roaring tiger in bold orange brush strokes with a handwritten script quote, printed large on the back and fading softly into the fabric, with a small CRDISTRICT line below.", kw=["tiger","hunger over fear","roaring tiger"]),
 "biggerone": dict(n="Lion Cub", q="A Bigger One Someday", s="A small lion cub peeking over a cream classic car in textured painting style, printed large on the back and fading softly into the fabric, with a small CRDISTRICT line below.", kw=["lion cub","bigger one someday","dream big"]),
}
for k, v in G.items():
    for typ in ["tee", "hd"]:
        if typ == "tee":
            t = f'{v["n"]} Graphic T-Shirt, {v["q"]} Back Print, {"Dark" if "Black" in v["n"] else "Black"} Streetwear Tee'
            g = [f'{v["kw"][0]} shirt'[:20], f'{v["kw"][1]}'[:20], f'{v["kw"][2]} tee'[:20], "motivational shirt", "gym shirt", "hustle shirt", "dark aesthetic tee", "oversized tee", "back print shirt", "streetwear tee", "graphic tee", "unisex t-shirt", "gift for him"]
        else:
            t = f'{v["n"]} Graphic Hoodie, {v["q"]} Back Print, {"Dark" if "Black" in v["n"] else "Black"} Pullover Sweatshirt'
            g = [f'{v["kw"][0]} hoodie'[:20], f'{v["kw"][1]}'[:20], f'{v["kw"][2]} hoodie'[:20], "motivational hoodie", "gym hoodie", "hustle sweatshirt", "dark aesthetic", "back print hoodie", "streetwear hoodie", "graphic hoodie", "cozy pullover", "unisex sweatshirt", "gift for him"]
        what = "shirt" if typ == "tee" else "hoodie"
        head = f'{t.split(",")[0]}. "{v["q"]}."\n\n{v["s"]} Minimal CR signature on the left chest.\n\nMade to order just for you, with free shipping. See the size chart in the photos before you order.\n\nABOUT THE DESIGN\nOriginal CRDistrict design, made with the help of AI tools and finished by hand. No real person or brand is shown. Print placement may vary slightly because each {what} is printed by hand.'
        out[f"{typ}_t{k}"] = dict(k=typ, t=t, d=head, g=g)
for k, v in out.items():
    assert len(v["g"]) == 13 and all(len(x) <= 20 for x in v["g"]), (k, [x for x in v["g"] if len(x) > 20])
    assert len(v["t"]) <= 140 and len(v["t"].split()) < 15, (k, len(v["t"].split()))
json.dump(out, open("n11.json", "w"), ensure_ascii=False, indent=1)
print(len(out))

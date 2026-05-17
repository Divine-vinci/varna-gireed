"""Generate Excalidraw wireframe for Varna GiREED — Warm Apothecary palette."""
import json
import random
import time

# WARM APOTHECARY PALETTE
BG_CANVAS = "#FAF7F2"        # warm parchment
BG_SURFACE = "#FFFFFF"
BG_MUTED = "#FDF4E6"         # soft saffron hero backdrop
BORDER = "#EAE5DC"
TEXT_PRIMARY = "#1A1A1A"
TEXT_SECONDARY = "#787774"
TEXT_TERTIARY = "#A8A29E"
CTA_BG = "#A85816"           # deep amber (matches bottle cap)
CTA_TEXT = "#FFFFFF"
WA_BG = "#25D366"
WA_TEXT = "#FFFFFF"
ACCENT_MINT_BG = "#E8F5E9"       # NAFDAC, trust
ACCENT_MINT_TEXT = "#2E7D32"
ACCENT_CORAL_BG = "#FFEBE6"      # urgency (gentle)
ACCENT_CORAL_TEXT = "#C62828"
ACCENT_HONEY_BG = "#FFF8E1"      # stars, recommended
ACCENT_HONEY_TEXT = "#F57C00"

elements = []
_id_counter = 0
def nid():
    global _id_counter
    _id_counter += 1
    return f"el_{_id_counter}"

def base():
    return {
        "angle": 0, "strokeColor": TEXT_PRIMARY, "backgroundColor": "transparent",
        "fillStyle": "solid", "strokeWidth": 1, "strokeStyle": "solid",
        "roughness": 0, "opacity": 100, "groupIds": [], "frameId": None,
        "roundness": {"type": 3}, "seed": random.randint(1, 2**31),
        "version": 1, "versionNonce": random.randint(1, 2**31),
        "isDeleted": False, "boundElements": None,
        "updated": int(time.time() * 1000), "link": None, "locked": False,
    }

def rect(x, y, w, h, bg="transparent", stroke=BORDER, sw=1, rounded=True):
    el = base()
    el.update({"id": nid(), "type": "rectangle", "x": x, "y": y, "width": w, "height": h,
        "backgroundColor": bg, "strokeColor": stroke, "strokeWidth": sw,
        "roundness": {"type": 3} if rounded else None})
    elements.append(el); return el

def text(x, y, content, size=16, color=TEXT_PRIMARY, align="left", w=None, bold=False):
    el = base()
    lines = content.split("\n")
    height = size * 1.25 * len(lines)
    width = w if w else max(len(l) for l in lines) * size * 0.6
    el.update({"id": nid(), "type": "text", "x": x, "y": y,
        "width": width, "height": height, "text": content,
        "fontSize": size, "fontFamily": 5, "textAlign": align,
        "verticalAlign": "top", "baseline": int(size * 0.85),
        "strokeColor": color, "containerId": None, "originalText": content,
        "lineHeight": 1.25, "autoResize": True, "roundness": None})
    elements.append(el); return el

def section(x, y, w, h, label, bg=BG_SURFACE, stroke=BORDER):
    rect(x, y, w, h, bg=bg, stroke=stroke, sw=1)
    text(x + 12, y + 8, label, size=10, color=TEXT_TERTIARY)

def button(x, y, w, h, label, bg=CTA_BG, stroke=CTA_BG, text_color=CTA_TEXT):
    rect(x, y, w, h, bg=bg, stroke=stroke, sw=1)
    text(x + w/2 - len(label)*4, y + h/2 - 8, label, size=14, color=text_color, bold=True)

# Page background
MX = 100; MW = 390; PAGE_H = 4800
rect(MX - 80, 50, MW + 220, PAGE_H + 200, bg=BG_CANVAS, stroke=BG_CANVAS, sw=0, rounded=False)

y = 100
text(MX, y - 60, "GiREED Capsules — Varna Health", size=22, color=TEXT_PRIMARY, bold=True)
text(MX, y - 30, "Warm Apothecary palette · NAFDAC-compliant · Mobile-first DR", size=12, color=TEXT_SECONDARY)

# Phone frame
rect(MX - 10, y, MW + 20, PAGE_H, bg=BG_SURFACE, stroke=BORDER, sw=1)

# 1. STICKY HEADER
section(MX, y + 10, MW, 50, "STICKY HEADER")
text(MX + 16, y + 26, "VARNA HEALTH", size=14, color=TEXT_PRIMARY, bold=True)
text(MX + 16, y + 44, "★★★★★  1,000+ wellness customers", size=9, color=ACCENT_HONEY_TEXT)
button(MX + MW - 110, y + 18, 96, 28, "📞 Call Us", bg=WA_BG, stroke=WA_BG)
y += 70

# 2. NAFDAC + URGENCY BANNER
rect(MX, y, MW, 32, bg=ACCENT_MINT_BG, stroke=ACCENT_MINT_BG, sw=0)
text(MX + 16, y + 9, "✓ NAFDAC approved · Free consultation included", size=11, color=ACCENT_MINT_TEXT, bold=True)
y += 42

# 3. HERO
section(MX, y, MW, 520, "HERO", bg=BG_MUTED, stroke=BG_MUTED)
text(MX + 18, y + 28, "Natural Ayurvedic\nrelief for ulcer\nsymptoms.", size=22, color=TEXT_PRIMARY, bold=True)
text(MX + 18, y + 130, "GiREED Capsules — supports digestive healing\nfor people with peptic, gastric,\nstomach & H-pylori ulcer symptoms.", size=12, color=TEXT_SECONDARY)
# Hero product image
rect(MX + 18, y + 210, MW - 36, 200, bg=BG_SURFACE, stroke=BORDER, sw=1)
text(MX + MW/2 - 90, y + 295, "[PRODUCT IMG: GiREED bottle\nfront + back, amber, on wood]", size=10, color=TEXT_TERTIARY, align="center")
# Trust badges row
trust_y = y + 430
trust_items = [
    ("NAFDAC\napproved", ACCENT_MINT_BG, ACCENT_MINT_TEXT),
    ("Pay on\nDelivery", ACCENT_MINT_BG, ACCENT_MINT_TEXT),
    ("Free\nConsultation", ACCENT_MINT_BG, ACCENT_MINT_TEXT),
]
for i, (item, bg, tc) in enumerate(trust_items):
    bx = MX + 18 + i * 122
    rect(bx, trust_y, 114, 50, bg=bg, stroke=bg, sw=0)
    text(bx + 14, trust_y + 10, item, size=10, color=tc, bold=True)
y += 510

# CTAs
button(MX + 18, y, MW - 36, 48, "Order Now — Pay on Delivery", bg=CTA_BG, stroke=CTA_BG)
y += 60
button(MX + 18, y, MW - 36, 44, "Talk to Our Consultant on WhatsApp", bg=WA_BG, stroke=WA_BG)
y += 64

# 5. SOCIAL PROOF
rect(MX, y, MW, 64, bg=ACCENT_HONEY_BG, stroke=ACCENT_HONEY_BG, sw=0)
text(MX + 18, y + 12, "★★★★★  4.9 / 5 — from 1,000+ customers", size=13, color=ACCENT_HONEY_TEXT, bold=True)
text(MX + 18, y + 40, "\"My ulcer pain reduced in the first 4 weeks.\" — Mr. Adewale", size=10, color=TEXT_SECONDARY)
y += 80

# 6. PAIN AGITATION
section(MX, y, MW, 240, "PAIN AGITATION")
text(MX + 18, y + 28, "If you've ever...", size=18, color=TEXT_PRIMARY, bold=True)
pains = [
    "Woken up at midnight with sharp stomach pain,",
    "Worried about what food will trigger you next,",
    "Felt bloating, nausea, or burning every day,",
    "Tried antacids and PPIs that only relieve briefly,",
]
for i, p in enumerate(pains):
    text(MX + 18, y + 62 + i * 22, p, size=12, color=TEXT_SECONDARY)
text(MX + 18, y + 170, "You're not alone. And there's a natural option.", size=13, color=TEXT_PRIMARY, bold=True)
y += 260

# 7. SOLUTION INTRO
section(MX, y, MW, 280, "SOLUTION INTRO — What is GiREED?")
text(MX + 18, y + 28, "What is GiREED?", size=18, color=TEXT_PRIMARY, bold=True)
text(MX + 18, y + 58, "GiREED is an Ayurvedic capsule made in India from 5 natural ingredients used for centuries to support digestive healing.", size=11, color=TEXT_SECONDARY, w=MW - 36)
# Product mini-image
rect(MX + 18, y + 130, MW - 36, 130, bg=BG_MUTED, stroke=BORDER, sw=1)
text(MX + MW/2 - 80, y + 185, "[IMG: Single GiREED bottle\nclose-up showing label]", size=10, color=TEXT_TERTIARY, align="center")
y += 300

# 8. INGREDIENTS
section(MX, y, MW, 340, "INGREDIENTS — 5 active naturals")
text(MX + 18, y + 28, "What's inside each capsule", size=16, color=TEXT_PRIMARY, bold=True)
ingredients = [
    ("Aloe Vera", "Soothes stomach lining"),
    ("Licorice (Yashtimadhu)", "Reduces inflammation"),
    ("Indian Frankincense", "Anti-inflammatory support"),
    ("Guduchi", "Immune & digestive support"),
    ("Triphala", "Aids gentle digestion"),
]
for i, (ing, desc) in enumerate(ingredients):
    iy = y + 60 + i * 48
    rect(MX + 18, iy, MW - 36, 38, bg=BG_MUTED, stroke=BG_MUTED, sw=0)
    text(MX + 30, iy + 8, ing, size=12, color=TEXT_PRIMARY, bold=True)
    text(MX + 30, iy + 22, desc, size=10, color=TEXT_SECONDARY)
y += 360

# 9. HOW IT WORKS
section(MX, y, MW, 320, "HOW IT WORKS — 3 steps")
text(MX + 18, y + 28, "3 simple steps to your first bottle", size=14, color=TEXT_PRIMARY, bold=True)
steps = [
    ("1", "Place your order", "Fill the form. No payment required upfront."),
    ("2", "We deliver in 24-72hrs", "Lagos: 24h. Other states: 2-3 days."),
    ("3", "Pay on delivery + consultation", "Pay the rider. Then talk to our consultant for your free diet plan."),
]
for i, (num, title, desc) in enumerate(steps):
    sy = y + 70 + i * 76
    el = base()
    el.update({"id": nid(), "type": "ellipse", "x": MX + 24, "y": sy + 8,
        "width": 44, "height": 44, "backgroundColor": CTA_BG, "strokeColor": CTA_BG,
        "strokeWidth": 0, "roundness": None})
    elements.append(el)
    text(MX + 42, sy + 18, num, size=18, color=CTA_TEXT, bold=True)
    text(MX + 84, sy + 8, title, size=13, color=TEXT_PRIMARY, bold=True)
    text(MX + 84, sy + 32, desc, size=10, color=TEXT_SECONDARY, w=280)
y += 340

# 10. BUNDLE OFFER
section(MX, y, MW, 400, "BUNDLE OFFER")
text(MX + 18, y + 28, "Choose your treatment plan", size=16, color=TEXT_PRIMARY, bold=True)
text(MX + 18, y + 52, "Pay on delivery · Free shipping · Each bottle: 120 capsules", size=11, color=TEXT_SECONDARY)
bundles = [
    ("1 BOTTLE", "₦25,000", "TRIAL", "Try it first", "", BORDER, BG_SURFACE, TEXT_PRIMARY),
    ("2 BOTTLES", "₦45,000", "SAVE ₦5,000", "Most start here", "POPULAR", ACCENT_HONEY_TEXT, ACCENT_HONEY_BG, ACCENT_HONEY_TEXT),
    ("3 BOTTLES", "₦60,000", "SAVE ₦15,000", "Full 90-day plan", "RECOMMENDED", ACCENT_MINT_TEXT, ACCENT_MINT_BG, ACCENT_MINT_TEXT),
]
for i, (qty, price, save, tag, badge, border_color, badge_bg, badge_text_color) in enumerate(bundles):
    by = y + 80 + i * 104
    border_w = 2 if badge else 1
    rect(MX + 18, by, MW - 36, 92, bg=BG_SURFACE, stroke=border_color, sw=border_w)
    if badge:
        rect(MX + MW - 130, by - 8, 110, 22, bg=badge_bg, stroke=badge_bg, sw=0)
        text(MX + MW - 118, by - 4, badge, size=8, color=badge_text_color, bold=True)
    text(MX + 30, by + 12, qty, size=11, color=TEXT_SECONDARY, bold=True)
    text(MX + 30, by + 32, price, size=22, color=TEXT_PRIMARY, bold=True)
    text(MX + 30, by + 62, save, size=10, color=badge_text_color, bold=True)
    text(MX + 30, by + 76, tag, size=10, color=TEXT_TERTIARY)
    text(MX + MW - 78, by + 36, "Select →", size=12, color=CTA_BG, bold=True)
y += 420

# 11. WHATSAPP TESTIMONIALS
section(MX, y, MW, 620, "TESTIMONIALS — WhatsApp slider")
rect(MX + 18, y + 30, MW - 36, 40, bg="#075E54", stroke="#075E54", sw=0)
text(MX + 30, y + 42, "WhatsApp · Customer Reviews", size=12, color=CTA_TEXT, bold=True)
text(MX + MW - 90, y + 42, "< 1 / 5 >", size=10, color=CTA_TEXT)
rect(MX + 18, y + 70, MW - 36, 510, bg="#ECE5DD", stroke="#ECE5DD", sw=0, rounded=False)
testis = [
    ("Mr. Adewale Majiyagbe", "11:42", "After 10 years with ulcer, I felt real relief in the first 4 weeks of GiREED. By 12 weeks, the discomfort was gone. Took the full 3 bottles. ★★★★★"),
    ("Mr. Fishinton (Edo)", "3:18", "I was skeptical at first. Bought 3 months. My endoscopy showed I'm now ulcer free. Worth it. ★★★★★"),
    ("Mrs. Ozimede (Kwara)", "9:07", "I had lost trust in buying online. Glad I gave this a shot — GiREED actually worked for me. ★★★★★"),
    ("AbdulSalam (Sokoto)", "6:54", "For 6 years I couldn't go out with my husband. After GiREED, I move around freely. Marriage saved. ★★★★★"),
]
by = y + 80
for name, t, msg in testis:
    rect(MX + 30, by, MW - 60, 110, bg=BG_SURFACE, stroke=BG_SURFACE, sw=0)
    text(MX + 42, by + 8, name, size=11, color=WA_BG, bold=True)
    text(MX + MW - 78, by + 8, t, size=9, color=TEXT_TERTIARY)
    text(MX + 42, by + 28, msg, size=10, color=TEXT_PRIMARY, w=300)
    by += 120
y += 640

# 12. RISK REVERSAL
section(MX, y, MW, 200, "RISK REVERSAL")
rect(MX + 18, y + 30, MW - 36, 160, bg=ACCENT_MINT_BG, stroke=ACCENT_MINT_BG, sw=0)
text(MX + 18, y + 60, "Pay only when it arrives.", size=15, color=ACCENT_MINT_TEXT, bold=True, align="center")
text(MX + 18, y + 100, "Inspect the bottle, check the seal, confirm\nNAFDAC marking — then pay the rider.\nNot satisfied? Don't pay.", size=11, color=TEXT_PRIMARY, align="center")
text(MX + 18, y + 165, "+ Free consultation with every order", size=11, color=ACCENT_MINT_TEXT, bold=True, align="center")
y += 220

# 13. FAQ
section(MX, y, MW, 300, "FAQ (before order form)")
text(MX + 18, y + 28, "Frequently asked questions", size=14, color=TEXT_PRIMARY, bold=True)
faqs = [
    "Is GiREED safe to take with my current medication?",
    "How long before I notice improvement?",
    "What's the difference between 1, 2, and 3 bottles?",
    "Is there a money-back guarantee?",
    "Can pregnant women take this?",
    "What's the delivery cost?",
]
for i, q in enumerate(faqs):
    fy = y + 60 + i * 38
    text(MX + 18, fy + 10, q, size=11, color=TEXT_PRIMARY)
    text(MX + MW - 36, fy + 10, "+", size=14, color=TEXT_SECONDARY, bold=True)
    el = base()
    el.update({"id": nid(), "type": "line", "x": MX + 18, "y": fy + 36,
        "width": MW - 36, "height": 0, "points": [[0, 0], [MW - 36, 0]],
        "strokeColor": BORDER, "strokeWidth": 1, "roundness": None})
    elements.append(el)
y += 320

# 14. ORDER FORM
section(MX, y, MW, 540, "ORDER FORM (simplified, 5 fields)")
text(MX + 18, y + 28, "Place your order", size=18, color=TEXT_PRIMARY, bold=True)
text(MX + 18, y + 54, "Pay when it arrives · Free consultation included", size=11, color=ACCENT_MINT_TEXT, bold=True)
form_fields = [
    "Full name",
    "Phone number (we'll call to confirm)",
    "Delivery address",
    "City & state",
    "Bottles  ( 1  /  2  /  3 )",
]
for i, f in enumerate(form_fields):
    fy = y + 90 + i * 64
    text(MX + 18, fy, f, size=10, color=TEXT_SECONDARY)
    rect(MX + 18, fy + 16, MW - 36, 38, bg=BG_SURFACE, stroke=BORDER, sw=1)
button(MX + 18, y + 430, MW - 36, 50, "Order Now — Pay on Delivery", bg=CTA_BG, stroke=CTA_BG)
text(MX + 18, y + 500, "Your details stay with us. Never shared.", size=10, color=TEXT_TERTIARY, align="center")
y += 560

# 15. FINAL URGENCY
section(MX, y, MW, 80, "FINAL URGENCY")
rect(MX + 18, y + 18, MW - 36, 52, bg=ACCENT_CORAL_BG, stroke=ACCENT_CORAL_BG, sw=0)
text(MX + 30, y + 28, "Order before 5pm for same-day Lagos dispatch.", size=11, color=ACCENT_CORAL_TEXT, bold=True)
text(MX + 30, y + 50, "Or chat us on WhatsApp: 0704 700 0536", size=10, color=TEXT_SECONDARY)
y += 100

# 16. FOOTER
section(MX, y, MW, 110, "FOOTER")
text(MX + 18, y + 24, "Varna Services Limited", size=11, color=TEXT_PRIMARY, bold=True)
text(MX + 18, y + 42, "Distributor of NAFDAC-approved natural health products", size=9, color=TEXT_SECONDARY)
text(MX + 18, y + 62, "0704 700 0536 · WhatsApp · support@varna.com.ng", size=10, color=TEXT_SECONDARY)
text(MX + 18, y + 84, "Privacy · Shipping · Terms · FAQ", size=9, color=TEXT_TERTIARY)
y += 130

# =============================================================
# ANNOTATIONS PANEL (right side)
# =============================================================
AX = 600; AY = 100
text(AX, AY - 60, "Warm Apothecary Palette", size=20, color=TEXT_PRIMARY, bold=True)
text(AX, AY - 30, "Health-grade DR · NAFDAC compliant · No false medical claims", size=11, color=TEXT_SECONDARY)

swatches = [
    ("Canvas (warm parchment)", BG_CANVAS, TEXT_PRIMARY),
    ("Surface (white)", BG_SURFACE, TEXT_PRIMARY),
    ("Hero backdrop (saffron)", BG_MUTED, TEXT_PRIMARY),
    ("Border", BORDER, TEXT_PRIMARY),
    ("Text primary", TEXT_PRIMARY, CTA_TEXT),
    ("Primary CTA (deep amber)", CTA_BG, CTA_TEXT),
    ("WhatsApp CTA (locked)", WA_BG, CTA_TEXT),
    ("Mint (NAFDAC/trust)", ACCENT_MINT_BG, ACCENT_MINT_TEXT),
    ("Coral (urgency, gentle)", ACCENT_CORAL_BG, ACCENT_CORAL_TEXT),
    ("Honey (stars/popular)", ACCENT_HONEY_BG, ACCENT_HONEY_TEXT),
]
for i, (name, bg, tc) in enumerate(swatches):
    sy = AY + i * 52
    rect(AX, sy, 60, 40, bg=bg, stroke=BORDER, sw=1)
    text(AX + 72, sy + 8, name, size=11, color=TEXT_PRIMARY, bold=True)
    text(AX + 72, sy + 24, bg, size=10, color=TEXT_SECONDARY)

# Compliance principles
CY = AY + len(swatches) * 52 + 30
rect(AX, CY, 450, 240, bg=BG_SURFACE, stroke=BORDER, sw=1)
text(AX + 16, CY + 12, "Medical Claim Compliance", size=14, color=TEXT_PRIMARY, bold=True)
principles = [
    "Use 'supports', 'helps', 'soothes' — never 'cures'",
    "'Relief from symptoms' — never 'permanent eradication'",
    "Display NAFDAC approval prominently",
    "Add 'consult your doctor before use' microcopy",
    "Remove all anti-doctor / conspiracy framing",
    "Testimonials are personal experience, not medical claims",
    "No before/after medical imagery (Meta will flag)",
    "Add allergen / pregnancy precaution in FAQ",
]
for i, p in enumerate(principles):
    text(AX + 24, CY + 42 + i * 22, f"·  {p}", size=11, color=TEXT_PRIMARY)

# Vs current site critique box
CY2 = CY + 280
rect(AX, CY2, 450, 320, bg=ACCENT_HONEY_BG, stroke=ACCENT_HONEY_TEXT, sw=1)
text(AX + 16, CY2 + 12, "Top changes from current site", size=14, color=TEXT_PRIMARY, bold=True)
changes = [
    "Hero rewrites from corporate to ulcer-specific",
    "ALL TITLE CASE → sentence case (readable)",
    "Price + POD + NAFDAC visible above the fold",
    "CTA 'CONTACT US' → 'Order Now — Pay on Delivery'",
    "Anti-doctor framing removed entirely",
    "Form 9 fields → 5 (no 'are you financially ready?')",
    "Testimonials → WhatsApp bubble slider format",
    "Real product photos (you have these) front and center",
    "Bundle savings actually framed as savings",
    "Ingredients given dedicated section (Ayurvedic flex)",
    "FAQ moved before form to kill objections",
    "Compliant medical claims throughout",
]
for i, c in enumerate(changes):
    text(AX + 24, CY2 + 42 + i * 22, f"·  {c}", size=11, color=TEXT_PRIMARY)

out = {
    "type": "excalidraw", "version": 2, "source": "https://excalidraw.com",
    "elements": elements,
    "appState": {"viewBackgroundColor": BG_CANVAS, "gridSize": 20},
    "files": {},
}
with open("varna-gireed-wireframe.excalidraw", "w", encoding="utf-8") as f:
    json.dump(out, f, indent=2)
print(f"Wrote {len(elements)} elements to varna-gireed-wireframe.excalidraw")

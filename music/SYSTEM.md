# نظام الموسيقى والمؤثرات الصوتية تاع La Pérla

هذا هو المرجع لكل فيديو (ريل وستوري) قبل النشر. كتبو صاحب المتجر في 19 ديسمبر 2026، ومطبّق بالأدوات اللي في `audio/`.
القاعدة الأولى فوق كل شي: **حتى حاجة تجيب للصفحة إنذار حقوق**. كي يكون شك، الفيديو يخرج صامت.

## 1) مكتبة الموسيقى
- `music/catalog.json` هو السجل: كل مقطع فيه `file`، `title`، `mood` (التصنيف)، `bpm`، `source`، `url`، `license`، `content_id_risk`.
  **ما يتستعمل حتى مقطع ماشي في الكاتالوغ ولا ما عندوش ترخيص مكتوب.**
- المصادر المسموحة:
  1. `music/original/`: موسيقى أصلية تاع La Pérla، مصنوعة بـ `audio/engine.py` (بلا عينات، بلا حقوق تاع حد آخر). خطر Content ID: والو.
  2. Pixabay Music، Mixkit، YouTube Audio Library: غير المقاطع اللي ترخيصها يسمح بالاستعمال التجاري والإعلاني، ومكتوب في الصفحة تاعها بلي ما عليهاش Content ID. يتسجلو بالاسم، الرابط، والترخيص.
- **العائق التقني:** الشبكة هنا ما تخليش نوصلو لـ pixabay.com وmixkit.co وyoutube.com. حلّين:
  - صاحب المتجر يسمح بالدومينات في claude.ai ← Settings ← Capabilities (pixabay.com، cdn.pixabay.com، mixkit.co، assets.mixkit.co)، ومن بعد المهمة تهبّط وحدها.
  - ولا يهبّطهم هو ويحطهم في `music/library/` (ولا يبعثهم في المحادثة)، ويكتب لكل واحد الرابط تاعو باه يتسجل في الكاتالوغ.
- التصنيفات: Luxury، Fashion، Emotional، Promotional، Cinematic، Elegant، Energetic (حقل `mood`).

## 1-ب) طلب صاحب المتجر (19/12): موسيقى أكثر حماسية شوية
- الاختيار الافتراضي يكون **حماسي**: `rai-energy-118`، `runway-drive-124`، `oriental-trap-140`، `fashion-beat-modern`، `oriental-darbuka-hijaz`.
- البيانو الهادي (`luxury-piano-ambient`) والعاطفي (`emotional-piano-strings`) برك للريل العاطفي (عايلة، تراث، 45+) ولا لمشهد تفاصيل قصير، ماشي كخيار عادي.
- حتى في الفيديو الهادي: ابدا الهوك بطاقة (soft-impact، ولا ابدا من بلاصة فيها إيقاع في المقطع بـ `music_offset`).

## 1-ج) المصادر المجانية الآمنة (بحث 19/12) وقواعد التهبيط
| المصدر | الترخيص | Content ID | القرار |
|---|---|---|---|
| Mixkit (mixkit.co/free-stock-music) | Free License: تجاري، سوشيال، إعلانات، بلا ذكر المؤلف | ما مذكورش؛ نادر | ✅ مسموح |
| Pixabay Music (pixabay.com/music) | تجاري وإعلانات، بلا ذكر المؤلف | بعض المقاطع مسجّلة (علامة الدرع 🛡️) | ✅ غير المقاطع اللي **ما فيهاش** الدرع |
| FreePD (freepd.com) | Public Domain / CC0 | والو | ✅ مسموح |
| YouTube Audio Library | المقاطع «بلا attribution» برك | آمن في YouTube، ماشي مضمون في Meta | ⚠️ احتياط |
| Incompetech، Bensound (المجاني)، Free Music Archive | CC-BY ولا يتبدّل حسب المقطع، يلزم ذكر المؤلف | متبدّل | ❌ لا |
| أغاني ترند، TikTok، YouTube العادي، أي موقع بلا ترخيص واضح | — | — | ❌ ممنوع |

**قبل ما تستعمل مقطع من برّا:** حل صفحتو واقرا الترخيص، تأكد بلي ما فيهش علامة Content ID، سجّلو في `music/catalog.json` (title، source، url، license، content_id_risk)، وحطّو في `music/library/`.
**حالة الشبكة (19/12، بعد ما سمح بيهم صاحب المتجر):** Mixkit يخدم (mixkit.co + assets.mixkit.co). Pixabay يرد 403 (الموقع نفسو يحبس البوتات، ماشي الإعداد): ما تعاودش تجرب أكثر من مرة. FreePD ما يجاوبش ضرك.
**Mixkit عملياً:** صفحات `https://mixkit.co/free-stock-music/tag/<tag>/` ولا `/mood/<mood>/` فيهم JSON-LD (name، genre، byArtist، duration، url تاع mp3، copyrightNotice). خوذ غير اللي `copyrightNotice` = «Mixkit Stock Music Free License». هبّط `https://assets.mixkit.co/music/<id>/<id>.mp3` لـ `music/library/mixkit/<slug>.mp3`، وسجّل في الكاتالوغ مع `bpm` و`best_offset` (أقوى 20 ثانية). تجنّب المقاطع اللي عنوانها ديني ولا حساس.
**المكتبة (19/12):** 12 مقطع Mixkit حماسي في `music/library/mixkit/` (Feast From The East شرقي هاوس، Cat Walk، One More Dance، What About Action?، Oh Lord، Talent in the Air، Golden Storm، Gimme that Groove!، Waka Floka Type، Can't Get You Off My Mind، Seduction، Tech House vibes). استعمل `best_offset` من الكاتالوغ كـ `music_offset`.

**الشبكة:** المواقع هاذو محبوسين في هاذ البيئة حتى يسمح بيهم صاحب المتجر في claude.ai ← Settings ← Capabilities: `pixabay.com`، `cdn.pixabay.com`، `mixkit.co`، `assets.mixkit.co`، `freepd.com`. ما تعاودش تجرب أكثر من مرة في الدورة. ملي يتسمحو: هبّط 2–3 مقاطع حماسية جداد في الأسبوع (fashion، oriental، upbeat، dance) باه المكتبة تكبر.

## 2) تحليل الفيديو قبل الموسيقى (إجباري)
اكتب في `posts/<…>/audio-plan.json` تحت `analysis`:
1. المنتج 2. الفئة العمرية 3. الحالة النفسية المطلوبة 4. الزاوية التسويقية 5. سرعة المشاهد والانتقالات 6. طبيعة الرسالة 7. الهدف (انتباه، رغبة، ثقة، شراء).
ما تختارش الموسيقى قبل ما تكمّل التحليل.

## 3) الموسيقى حسب الزاوية (اقتراحات، ماشي قوالب)
| الزاوية | الأسلوب | من المكتبة الأصلية |
|---|---|---|
| فخامة وأناقة | Luxury Cinematic، Elegant Piano، Soft Luxury | `luxury-piano-ambient` |
| تفاصيل القماش والخياطة | Soft Ambient، Minimal Piano | `luxury-piano-ambient` (أهدى، dips) |
| عروض وتخفيضات | Upbeat Fashion، Energetic Beat | `rai-energy-118`، `fashion-beat-modern` |
| إطلاق منتج جديد | Epic Cinematic، Runway، Build-up | `runway-drive-124` (drop في 7.7ث)، `cinematic-launch` |
| المشاعر، العايلة، التراث | Emotional Piano، Soft Strings | `emotional-piano-strings` |
| القفطان، ينّاير، الأعراس | Oriental، Darbuka، Raï | `rai-energy-118`، `oriental-darbuka-hijaz` |
| الثقة والجودة | Warm Acoustic، Elegant | `luxury-piano-ambient` |
| جذب الانتباه (18–25) | Fashion Beat، Strong Intro | `oriental-trap-140`، `runway-drive-124`، `fashion-beat-modern` |

## 4) التوزيع داخل الفيديو (في `audio-plan.json`)
1. مقدمة صوتية من أول إطار (`fade_in` قصير، `soft-impact` تحت الهوك).
2. الموسيقى تدخل مع ظهور المنتج (`music_offset` يختار البلاصة المناسبة في المقطع).
3. تصاعد عند كشف التفاصيل المهمة (`swells`).
4. مؤثرات دقيقة على الانتقالات المهمة برك (`sfx`).
5. لحظات هدوء لإبراز التفاصيل ولا النص (`dips`).
6. نهاية متناسقة مع الدعوة للشراء (`fade_out`).
7. إذا كان في الفيديو كلام ولا صوت أصلي، الموسيقى تنخفض تحتو وحدها (ducking −10 dB).

## 5) المؤثرات (`sfx/`، أصلية)
`whoosh` للانتقالات · `soft-impact` لظهور المنتج · `sparkle` للأناقة واللمعان · `pop` للنصوص والعناوين · `cinematic-rise` قبل الكشف · `fabric` لتفاصيل القماش.
بلا إفراط: 3–8 مؤثرات في ريل تاع 15 ثانية، ومستوى بين −8 و−15 dB.

## 6) التخصيص حسب الجمهور
18–25: سريع، beat · 25–35: أناقة، ثقة · 35–45: هادي، دافي · 45+: سينمائي، عاطفي، تراث. والمناسبة ومستوى الفخامة.

## 7) قواعد المونتاج
جودة الفيديو كيما هي (الصوت يتركّب بلا ما يتعاود ترميز الفيديو)، ما يتبدّلش لون ولا تفصيل في اللبسة، انتقالات بالمعنى ماشي عشوائية، القص على الإيقاع كي يخدم (beat = 60/BPM)، الموسيقى ما تغطيش المنتج، المنتج يبان في أول ثانيتين.

## 8) التنويع
`music/usage.json` يسجّل كل استعمال (`audio/mix.py` يكتب وحدو). ما تعاودش نفس المقطع في جوج فيديوهات ورا بعض، ولا نفس البلاصة (`music_offset`) في نفس الأسبوع.

## 9) مراقبة الجودة قبل النشر
`python3 audio/qc.py <video> <music>`: الفيديو 9:16 H.264 30fps، الصوت AAC، المدة متطابقة، الصوت −14 LUFS (−16.5 حتى −11.5)، الذروة ≤ −1 dBTP، ما كاينش سكوت مفاجئ، والموسيقى في الكاتالوغ بترخيص. **qc ما نجحش = ما ينتشرش.**
زيد: استخرج إطارات وشوفهم، وشوف شكل الموجة مع بلايص القطعات (`showwavespic`) باه تتأكد بلي التصاعد والهدوء في بلاصتهم.
ملاحظة صريحة: Claude ما يسمعش الصوت. يتأكد بالقياسات (الموجة، الطيف، الصوت العالي والذروة). صاحب المتجر يسمع الفيديوهات الأولى ويقول واش يعجبو.

## 10) القاعدة الأساسية
كل فيديو: فكرة مستقلة، هوك، موسيقى خاصة بيه، مؤثرات مناسبة، إيقاع مونتاج يخدم الرسالة، وهدف تسويقي واضح. نقدر نعاودو نركبو الصور والمقاطع اللي في المكتبة باه نصنعو فيديوهات جداد بزوايا جداد.

## كيفاش تخدم (للمهمة المجدولة)
1. ركّب الفيديو صامت (مسار AAC صامت) كيما العادة → `reel_silent.mp4`.
2. اكتب `audio-plan.json` (التحليل + الموسيقى + dips/swells + sfx على أوقات القطعات).
3. `python3 audio/mix.py posts/<…>/audio-plan.json` → `reel.mp4`.
4. `python3 audio/qc.py posts/<…>/reel.mp4 <music>`. إذا فشل: صلّح ولا انشر صامت وقول لصاحب المتجر.
5. نفس الشي للستوري (`story-audio-plan.json`، موسيقى مختلفة ولا بلاصة مختلفة من نفس المقطع).

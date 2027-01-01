/* Original Road to Gold curriculum, Jan 2027. */
const ROAD_ML = [
  [
    "Linear Regression / OLS",
    "مدل ŷ=Xw+b؛ SSE=||Xw−y||². گرادیان 2Xᵀ(Xw−y) و معادله نرمال XᵀXw=Xᵀy. ستون‌های وابسته باعث عدم یکتایی می‌شوند؛ lstsq یا pinv بهتر از وارون مستقیم است. برای بایاس ستون یک اضافه کن.",
    "x=(1,2), y=(2,5)، بدون بایاس: w=(2+10)/(1+4)=12/5.",
    "برای x=(1,3)، y=(2,4) بدون بایاس w و SSE کمینه را حساب کن.",
    "w=14/10=1.4؛ باقیمانده‌ها −0.6 و0.2؛ SSE=.4.",
    "fit_ols(X,y) با lstsq؛ ستون تکراری، بایاس و پیش‌بینی را تست کن.",
    "X دو ستون برابر u≠0 و y=u دارد. همه جواب‌های OLS و جواب کم‌نرم؟",
    "w₁+w₂=1؛ جواب کم‌نرم (1/2,1/2)."
  ],
  [
    "Ridge / Lasso / Elastic Net",
    "Ridge: SSE+λ||w||²؛ جواب (XᵀX+λI)⁻¹Xᵀy. Lasso: SSE+λ||w||₁؛ جریمه L1 جواب تنک می‌دهد و در صفر زیرگرادیان دارد. Elastic Net ترکیب L1 و L2 است. مقیاس ویژگی و بایاس بدون جریمه مهم‌اند.",
    "هدف (w−3)²+2|w| → soft threshold=1 → w=2.",
    "کمینه (w−4)²+2w² و (w−4)²+6|w|؟",
    "Ridge:4/3؛ Lasso:1.",
    "Ridge بسته و Lasso با proximal gradient؛ λ صفر، بزرگ و ستون وابسته.",
    "کمینه (w−2)²+6|w| چیست و چرا؟",
    "threshold=3 بزرگ‌تر از 2؛ صفر با زیرگرادیان شامل صفر."
  ],
  [
    "Logistic Regression / Softmax",
    "p=σ(z)=1/(1+exp(−z))، برای y∈{0,1} گرادیان BCE نسبت به z برابر p−y. چندکلاسه: softmax و CE، گرادیان p−onehot. از logsumexp برای پایداری استفاده کن؛ داده کاملاً جداشدنی ممکن است کمینه متناهی نداشته باشد.",
    "z=0,y=1 → p=.5 و dL/dz=−.5.",
    "x=(2,−1)، w=0، y=0، نرخ .1؛ یک گام GD.",
    "p=.5؛ ∇w=(1,−.5)؛ w'=(-.1,.05).",
    "Logistic و softmax پایدار؛ logits=±1000 و مجموع احتمال‌ها.",
    "دو نمونه یکسان x=1 با برچسب‌های 0 و1. w بهینه بدون بایاس؟",
    "گرادیان 2σ(w)−1؛ صفر در w=0 و مشتق دوم مثبت."
  ],
  [
    "KNN / Nearest Centroid",
    "KNN با فاصله، k همسایه و رأی‌گیری یا میانگین پیش‌بینی می‌کند؛ fit پارامتری ندارد. استانداردسازی، k، معیار فاصله و تساوی مهم‌اند. Nearest Centroid فاصله تا میانگین کلاس را مقایسه می‌کند.",
    "x=[0,2,3], y=[0,1,1], q=1.8؛ k=1 →1.",
    "x=[0,1,4,8], y=[0,0,1,1], q=3؛ k=1 و3؟",
    "نزدیک‌ترین4 →1؛ سه نزدیک4،1،0 →0.",
    "predict_knn برداری؛ tie کلاس کوچک‌تر و k=n را تست کن.",
    "چرا ضرب یک ویژگی در1000 می‌تواند KNN را عوض کند ولی تک‌بعد نه؟",
    "در چند بعد وزن نسبی ویژگی تغییر می‌کند؛ در یک بعد همه فاصله‌ها ضریب مشترک مثبت دارند."
  ],
  [
    "Naive Bayes / Bernoulli / Multinomial / Gaussian",
    "P(c|x)∝P(c)∏P(xⱼ|c). استقلال شرطی فرض مدل است. Bernoulli برای حضور، Multinomial برای شمارش، Gaussian برای ویژگی پیوسته. در فضای log جمع کن؛ smoothing از احتمال صفر جلوگیری می‌کند.",
    "prior برابر؛ P(x|A)=.8 و P(x|B)=.2 → P(A|x)=.8.",
    "prior(A)=1/3؛ P(x|A)=3/4، P(x|B)=1/4؛ posterior؟",
    "(1/4)/(1/4+1/6)=3/5.",
    "Multinomial NB با add-one smoothing و log prior؛ واژه جدید و سند خالی.",
    "در کلاس A شمارش دو واژه (3,1) است. α=1، احتمال واژه دوم؟",
    "(1+1)/(4+2)=1/3."
  ],
  [
    "LDA / QDA (Gaussian classifiers)",
    "مدل مولد Gaussian برای هر کلاس: μc، prior و کوواریانس. LDA کوواریانس مشترک دارد و مرز خطی؛ QDA کوواریانس جدا و مرز درجه دوم. کوواریانس تکین به منظم‌سازی نیاز دارد.",
    "در یک بعد μA=0، μB=4، واریانس مشترک و prior برابر؛ مرز2.",
    "μA=1، μB=5، واریانس یکسان، prior برابر؛ x=2.8 کدام کلاس؟",
    "فاصله‌ها1.8 و2.2 → A؛ مرز3.",
    "LDA با covariance pooled و solve؛ QDA با slogdet و regularization.",
    "چرا با Σ مشترک جمله xᵀΣ⁻¹x در اختلاف log likelihood حذف می‌شود؟",
    "در هر دو کلاس یکسان است؛ تنها جمله خطی و ثابت می‌ماند."
  ],
  [
    "Decision Tree / CART",
    "در هر گره تقسیم دودویی با بیشترین کاهش impurity: Gini=1−∑p² یا entropy=−∑p log p. در رگرسیون کاهش SSE. رشد بی‌حد overfit می‌کند؛ min_samples_leaf و max_depth یا pruning.",
    "گره (2,2) Gini=.5؛ دو برگ خالص کاهش .5.",
    "گره (3 مثبت,1 منفی) را به (2,0) و (1,1) تقسیم کن؛ gain Gini؟",
    "والد3/8؛ وزن برگ‌ها0 و1/4؛ gain=1/8.",
    "best_split روی نقاط میانی ویژگی یکتا، وزن فرزندان و min leaf.",
    "اگر split همه نمونه‌ها را یک طرف بفرستد، چرا نامعتبر است؟",
    "برگ خالی دارد و کاهش impurity اطلاعاتی ایجاد نمی‌کند."
  ],
  [
    "Bagging / Random Forest / Extra Trees",
    "Bagging روی bootstrap آموزش و میانگین می‌گیرد؛ کاهش واریانس وابسته به هم‌بستگی مدل‌هاست. Random Forest زیرمجموعه تصادفی ویژگی در هر split؛ Extra Trees آستانه تصادفی‌تر. OOB برای نمونه‌های خارج bootstrap.",
    "M مدل مستقل با واریانس σ² → واریانس میانگین σ²/M.",
    "M=4، واریانس هر مدل2 و covariance هر جفت1؛ واریانس میانگین؟",
    "(4×2+12×1)/16=1.25.",
    "bootstrap با RNG، رأی forest و OOB prediction.",
    "اگر همه مدل‌ها دقیقاً یک پیش‌بینی کنند، میانگین چه تغییری در واریانس می‌دهد؟",
    "هیچ؛ خروجی میانگین همان مدل است."
  ],
  [
    "AdaBoost",
    "y,h∈{−1,+1}؛ خطای وزنی ε، وزن مدل α=.5 log((1−ε)/ε). وزن نمونه exp(−αyh) ضرب و نرمال می‌شود. در مدل ضعیف ε<.5 لازم است؛ نویز برچسب ممکن است وزن زیادی بگیرد.",
    "ε=1/4 → α=.5 ln3؛ نسبت ضریب وزن غلط به درست3.",
    "۴ نمونه وزن برابر؛ یک خطا. وزن جدید نمونه غلط و هر درست؟",
    "غلط1/2؛ هر درست1/6.",
    "stump وزنی، update توزیع و رأی sign(∑αh)؛ ε صفر و .5.",
    "اگر ε=.5 باشد α چند است؟",
    "α=0؛ مدل سهمی ندارد."
  ],
  [
    "Gradient Boosting / XGBoost / LightGBM / CatBoost",
    "F←F+ηh، h روی گرادیان منفی loss برازش می‌شود. برای MSE با ضریب1/2، residual=y−F. XGBoost مشتق دوم و جریمه برگ؛ LightGBM رشد برگ‌محور؛ CatBoost روش‌های ویژه ویژگی دسته‌ای.",
    "y=(2,4)، F=(1,1)، residual=(1,3)؛ h=residual و η=.5 →F'=(1.5,2.5).",
    "y=(1,5)، F=2؛ h بهترین ثابت residual؛ η=.25؛ F'؟",
    "residual=(-1,3)، mean=1؛ F'=2.25.",
    "boosting با stump رگرسیون؛ train/val و shrinkage.",
    "چرا افزایش تعداد درخت با η بزرگ ممکن است خطای validation را افزایش دهد؟",
    "ظرفیت بیشتر و گام‌های بزرگ‌تر ممکن است overfit کنند؛ validation برای توقف."
  ],
  [
    "SVM / Hinge / Kernel",
    "Hard-margin: min ||w||²/2 با yᵢ(wᵀxᵢ+b)≥1. Soft-margin: +C∑max(0,1−margin). پهنای حاشیه2/||w||. Kernel ضرب داخلی فضای ویژگی را بدون ساخت صریح آن محاسبه می‌کند؛ RBF با γ.",
    "نقاط −1 و+1 با برچسب متناظر؛ w=1,b=0، پهنا2.",
    "برای y=−1,z=.5 hinge loss و مشتق نسبت به z؟",
    "margin=−.5، loss=1.5، مشتق=1.",
    "SGD linear SVM با hinge و L2؛ داخل/خارج حاشیه.",
    "K(x,z)=(1+xz)² در تک بعد، نگاشت ویژگی معتبر؟",
    "φ(x)=(1,√2 x,x²)."
  ],
  [
    "SVR / Huber / robust regression",
    "SVR: ε-insensitive loss=max(0,|y−ŷ|−ε) و regularization. MAE نسبت به داده پرت خطی است؛ Huber نزدیک صفر مربعی و دور خطی. انتخاب ε/δ با validation.",
    "خطای e=3، ε=1 → loss=2.",
    "Huber δ=2، H=e²/2 اگر |e|≤2، و 2(|e|−1) در غیر این صورت. H(1),H(4)؟",
    ".5 و6.",
    "gradient Huber و ε-insensitive؛ بررسی مشتق دو ناحیه.",
    "e=−.4 و ε=.5؛ گرادیان SVR نسبت به ŷ؟",
    "درون لوله، صفر."
  ],
  [
    "K-Means / K-Means++ / MiniBatch",
    "کمینه ∑||xᵢ−μcᵢ||²؛ assign نزدیک‌ترین مرکز، سپس update میانگین. هر مرحله هدف را زیاد نمی‌کند؛ کمینه محلی ممکن است. K-Means++ انتخاب مرکز بعدی متناسب D²؛ MiniBatch تقریب سریع‌تر.",
    "x=[0,2,10,12] با مراکز0 و10؛ پس از یک iteration مراکز1 و11.",
    "x=[0,3,7,10] و مراکز0 و10؛ assign و مراکز جدید و SSE؟",
    "گروه‌ها [0,3] و[7,10]، مراکز1.5 و8.5؛ SSE=9.",
    "KMeans بدون حلقه نمونه‌ها؛ چند initialization، empty cluster و inertia.",
    "چرا میانگین بهترین مرکز برای SSE است؟",
    "مشتق 2∑(μ−xᵢ)=0؛ Hessian مثبت."
  ],
  [
    "Hierarchical Clustering / linkage",
    "Agglomerative هر نمونه را خوشه مستقل می‌گیرد و نزدیک‌ترین خوشه‌ها را ادغام می‌کند. single=min، complete=max، average=میانگین فاصله جفت‌ها؛ Ward افزایش SSE را کمینه می‌کند. dendrogram امکان cut دارد.",
    "A={0,2}، B={6}؛ single=4، complete=6، average=5.",
    "A={1,3},B={7,9}؛ single و complete و average؟",
    "فاصله‌ها6،8،4،6؛ min4 max8 mean6.",
    "ماتریس فاصله و agglomerative ساده برای n کوچک.",
    "چرا single linkage در داده دارای زنجیره نقاط ممکن است خوشه‌های دور را وصل کند؟",
    "فقط یک جفت نزدیک کافی است؛ زنجیره پل می‌سازد."
  ],
  [
    "DBSCAN / OPTICS / HDBSCAN",
    "DBSCAN: core اگر در ε-neighborhood حداقل min_samples با خود نقطه باشد؛ border قابل دسترسی از core، noise سایر نقاط. OPTICS ترتیب دسترسی در مقیاس‌ها؛ HDBSCAN سلسله‌مراتب چگالی. چگالی متغیر چالش DBSCAN است.",
    "نقاط0,1,2,10؛ ε=1، min_samples=3؛1 core،0 و2 border،10 noise.",
    "0,1,2,3,20؛ ε=1، min_samples=2؛ خوشه و نویز؟",
    "0 تا3 یک خوشه (همه core)،20 noise.",
    "DBSCAN روی ماتریس فاصله؛ BFS از core و noise/border.",
    "چرا افزایش ε تعداد coreها را کاهش نمی‌دهد؟",
    "همسایگی فقط بزرگ‌تر می‌شود."
  ],
  [
    "Gaussian Mixture / EM",
    "GMM: p(x)=∑πk N(x|μk,Σk). E-step مسئولیت rᵢk نرمال‌شده؛ M-step π=Nk/n، μ=∑r x/Nk و کوواریانس وزنی. EM likelihood را کاهش نمی‌دهد؛ کوواریانس تکین نیاز به regularization.",
    "π برابر و چگالی3 و1 در x؛ r=(.75,.25).",
    "دو نقطه0 و4؛ مسئولیت component1 برابر .25,.75. μ1 و π1؟",
    "Nk=1؛ μ1=3؛ π1=.5.",
    "EM تک‌بعد با logsumexp، حداقل واریانس و پایش log likelihood.",
    "اگر مسئولیت همه نقاط برای component k صفر شود؟",
    "Nk=0 و تقسیم بر صفر؛ reinitialize یا حذف component."
  ],
  [
    "PCA / SVD / Low Rank",
    "مرکزسازی X؛ covariance=XᵀX/(n−1). eigenvectorهای بزرگ جهت بیشترین واریانس؛ SVD X=UΣVᵀ، ستون V جهت‌ها. بازسازی رتبه k، خطای فروبنیوس مربعی ∑σᵢ² حذف‌شده. مقیاس و leakage مهم‌اند.",
    "cov=diag(9,1)، PC1=(1,0) و نسبت واریانس .9.",
    "σ=(5,3,1)، رتبه1؛ خطای مربعی و نسبت واریانس حفظ‌شده؟",
    "10؛25/35=5/7.",
    "PCA با SVD؛ fit فقط train، transform و inverse_transform.",
    "اگر داده را مرکز نکنیم، جهت اول الزاماً بیشترین واریانس حول میانگین است؟",
    "نه؛ جهت میانگین ممکن است غالب شود."
  ],
  [
    "Fisher LDA / supervised dimensionality reduction",
    "Fisher LDA نسبت پراکندگی بین کلاس به درون کلاس را زیاد می‌کند: J(w)=wᵀS_Bw/(wᵀS_Ww). برای دو کلاس w∝S_W⁻¹(μ1−μ2). حداکثر C−1 بعد؛ برخلاف PCA برچسب استفاده می‌شود.",
    "S_W=I و اختلاف میانگین (2,1)؛ جهت (2,1).",
    "S_W=diag(4,1)، Δμ=(4,2)؛ جهت؟",
    "w∝(1,2).",
    "محاسبه S_W و S_B؛ whiten و eig؛ مقایسه PCA.",
    "برای۴ کلاس حداکثر چند محور Fisher غیرصفر داریم؟",
    "حداکثر3 چون rank(S_B)≤C−1."
  ],
  [
    "ICA / NMF / Sparse coding",
    "ICA مؤلفه‌های مستقل غیرGaussian را جدا می‌کند؛ whiten فقط بی‌هم‌بستگی می‌دهد نه استقلال. NMF: X≈WH، W,H≥0 برای داده نامنفی؛ alternating optimization. Sparse coding ضرایب تنک با L1.",
    "X=[[2,4],[1,2]]=WH با W=(2,1) و H=(1,2).",
    "X=[[3,6],[2,4]]، فاکتور نامنفی rank1 بده و ابهام مقیاس.",
    "W=(3,2) و H=(1,2)؛ Wc و H/c برای c>0 همان حاصل.",
    "NMF update: H←H⊙WᵀX/(WᵀWH+eps)، W مشابه؛ خطا را پایش کن.",
    "آیا covariance صفر حتماً استقلال می‌دهد؟ مثال.",
    "خیر؛ X متقارن و Y=X²، cov=0 اما وابسته."
  ],
  [
    "Isomap / t-SNE / UMAP / manifold",
    "Isomap فاصله ژئودزیک تقریبی گراف kNN و MDS؛ t-SNE احتمال همسایگی و KL(P||Q) با دنباله سنگین؛ UMAP گراف همسایگی fuzzy و embedding. نمودار برای مشاهده است، نه اثبات وجود خوشه؛ فاصله جهانی ممکن است تحریف شود.",
    "گراف خطی A-B-C با یال2 و3، فاصله A,C=5.",
    "A-B=1,B-C=2,A-C=5؛ کوتاه‌ترین A,C؟",
    "3 از مسیر B.",
    "گراف kNN + Floyd–Warshall برای n کوچک؛ MDS از B=−.5 J D² J.",
    "چرا اندازه خوشه t-SNE لزوماً واریانس اصلی نیست؟",
    "هدف بیشتر حفظ همسایگی محلی است؛ چگالی و مقیاس embedding تغییر می‌کنند."
  ],
  [
    "Anomaly detection / Isolation Forest / LOF / One-class SVM",
    "Isolation Forest با تقسیم تصادفی نقاط پرت را معمولاً زودتر جدا می‌کند. LOF چگالی محلی را با همسایه‌ها مقایسه می‌کند؛ One-class SVM مرز ناحیه عادی در فضای ویژگی. threshold را روی validation تعیین کن.",
    "LRD نقطه1 و متوسط LRD همسایه‌ها4؛ LOF≈4.",
    "LRD نقطه2 و LRD دو همسایه4 و6؛ LOF؟",
    "(4/2+6/2)/2=2.5.",
    "امتیاز فاصله kNN و LOF ساده؛ نقطه دور و خوشه کم‌چگالی طبیعی.",
    "چرا accuracy برای99 عادی و یک anomaly معیار ضعیفی است؟",
    "همه عادی accuracy=99% اما recall anomaly صفر."
  ],
  [
    "Semi-supervised / Label Propagation / Self-training",
    "Label propagation برچسب روی گراف شباهت پخش می‌شود؛ labeled clamp می‌شوند. Self-training pseudo-label با اطمینان بالا؛ خطای اولیه می‌تواند تقویت شود. split و class imbalance مهم است.",
    "وزن3 به A و1 به B؛ احتمال A=.75.",
    "وزن به A برابر2+1 و B برابر4؛ پیش‌بینی و احتمال A؟",
    "A=3/7، B=4/7؛ کلاس B.",
    "گراف kNN، ماتریس انتقال سطرنرمال F←PF؛ clamp labeled و توقف.",
    "چرا نباید برای pseudo-label از برچسب test استفاده کرد؟",
    "leakage؛ test دیگر ارزیابی مستقل نیست."
  ],
  [
    "Feature engineering / preprocessing / selection",
    "StandardScaler با μ و σ فقط train؛ impute، categorical encoding، polynomial features. Filter (MI/correlation)، wrapper (RFE)، embedded (Lasso/tree). Pipeline از leakage در CV جلوگیری می‌کند.",
    "train=[2,4,6]؛ μ=4؛ مرکز x=8 برابر4؛ σ جمعیتی √(8/3).",
    "train=[1,3]، σ جمعیتی1؛ test x=5 را استاندارد کن. اگر test جدا fit شود؟",
    "μ=2 →3؛ fit روی test اطلاعات توزیع test را وارد می‌کند.",
    "StandardScaler با eps برای ستون ثابت، one-hot با unknown و pipeline.",
    "ویژگی حاصل از target آینده در پیش‌بینی زمان حال چرا بد است؟",
    "در زمان پیش‌بینی در دسترس نیست؛ leakage."
  ],
  [
    "Validation / cross-validation / hyperparameter search",
    "Train برای fit، validation برای انتخاب، test فقط ارزیابی نهایی. K-fold، stratified، group split و time split. Grid/random search، nested CV برای کاهش bias انتخاب. bias–variance و منحنی یادگیری.",
    "۵-fold با n=100، هر بار80 train و20 validation.",
    "سه fold با scores .7,.8,.9؛ mean و std جمعیتی؟",
    ".8 و √(.02/3)≈.08165.",
    "KFold بدون leakage با RNG و stratified split؛ معیار validation.",
    "اگر از test برای انتخاب بین100 مدل استفاده کنیم؟",
    "مدل بر noise test انتخاب می‌شود؛ عملکرد خوش‌بینانه و test دیگر مستقل نیست."
  ],
  [
    "Metrics / imbalance / calibration",
    "precision=TP/(TP+FP)، recall=TP/(TP+FN)، F1=2PR/(P+R). ROC/PR-AUC، threshold و هزینه خطا. class_weight، oversampling فقط train. Calibration: probability با فراوانی واقعی سازگار؛ Brier و reliability.",
    "TP=3 FP=1 FN=2؛ P=.75 R=.6، F1=2/3.",
    "TP=8,FP=2,FN=12,TN=78؛ accuracy، precision، recall، F1؟",
    ".86؛.8؛.4؛ F1=8/15.",
    "confusion matrix برداری و sweep threshold؛ PR curve و Brier روی test جدا.",
    "برای p=.8 و y=0، Brier تک نمونه؟",
    ".64."
  ],
  [
    "Recommender Systems / Matrix Factorization",
    "Collaborative filtering از تعامل کاربران/آیتم‌ها؛ content-based از ویژگی. MF: R≈UVᵀ، loss فقط روی تعامل‌های مشاهده‌شده + regularization؛ negative sampling برای implicit. cold-start و split زمانی مهم‌اند.",
    "u=(1,2)، v=(3,1) → امتیاز5.",
    "u=(2,−1)، vA=(1,1)، vB=(0,−2)؛ رتبه‌بندی؟",
    "A=1، B=2؛ B اول.",
    "SGD برای MF روی triples (u,i,r)؛ regularization، cold-start و RMSE.",
    "چرا صفر کردن همه خانه‌های نامشخص به‌عنوان rating واقعی مدل را منحرف می‌کند؟",
    "عدم مشاهده لزوماً عدم علاقه نیست؛ missing با صفر واقعی متفاوت است."
  ],
  [
    "Time Series / forecasting",
    "ترتیب زمان را حفظ کن؛ lag features، moving average، trend/seasonality، exponential smoothing و ARIMA در حد شهود. forecast horizon و walk-forward validation. هیچ ویژگی‌ای از آینده نباید استفاده شود.",
    "EMA α=.5، s_old=4، x=10 → s_new=7.",
    "x=[2,5,8,11]، پیش‌بینی بعد با mean آخر3 و آخرین اختلاف ثابت؟",
    "mean=8؛ روند اختلاف3 →14.",
    "lag matrix و walk-forward؛ مقایسه naive last، moving average و linear regression.",
    "چرا shuffle split روی سری زمانی معمولاً مناسب نیست؟",
    "ممکن است آینده در train و گذشته در test باشد؛ leakage زمانی."
  ],
  [
    "Reinforcement Learning / bandits / Q-learning",
    "MDP حالت، عمل، انتقال و پاداش؛ بازده discounted ∑γᵗr. Bellman؛ Q←Q+α(r+γmax Q(s',a')−Q). ε-greedy تعادل exploration/exploitation؛ terminal مقدار آینده صفر.",
    "Q=2,r=1,γ=.9,maxQ'=4,α=.5 → Q'=3.3.",
    "Q=0,r=2,γ=.5,maxQ'=6,α=.2؛ Q جدید؟",
    "هدف5؛ Q'=1.",
    "ε-greedy bandit و tabular Q-learning در grid؛ terminal و seed.",
    "اگر γ=0 باشد عامل در Q-learning چه چیزی یاد می‌گیرد؟",
    "فقط پاداش فوری مورد انتظار."
  ],
  [
    "Ensemble stacking / voting / blending",
    "Voting میانگین احتمال یا رأی برچسب؛ stacking مدل meta را روی out-of-fold predictions آموزش می‌دهد، نه train prediction پایه‌ها. Blending از holdout استفاده می‌کند. کالیبراسیون و تنوع خطا مهم‌اند.",
    "سه احتمال .2,.7,.9 با وزن برابر → .6؛ threshold .5 →1.",
    "وزن‌های .2,.3,.5 و احتمال‌های .1,.6,.8؛ پیش‌بینی؟",
    ".02+.18+.4=.60 →1.",
    "OOF predictions از دو مدل و logistic meta؛ test محفوظ.",
    "چرا meta-model روی پیش‌بینی train پایه‌ها ممکن است overfit کند؟",
    "in-sample خوش‌بینانه است؛ OOF شبیه داده ندیده است."
  ],
  [
    "پروژه جامع ML / انتخاب مدل",
    "مسئله را از داده و معیار تعریف کن: baseline، split، pipeline، مدل‌های مقایسه‌ای، ablation، تحلیل خطا. برای داده جدولی Logistic/Ridge و tree ensemble؛ برای فاصله KNN/SVM، برای بدون برچسب clustering/PCA. هیچ الگوریتمی همیشه بهترین نیست.",
    "baseline F1=.50 و مدل A=.65 با test دست‌نخورده، بهبود validation .15 است.",
    "داده1000 نمونه با5% مثبت و افراد تکراری؛ طراحی split و معیار و سه baseline.",
    "group split بر فرد، در صورت امکان حفظ توزیع؛ PR-AUC/F1/recall هزینه‌محور؛ majority، Logistic وزنی، tree ensemble؛ threshold فقط validation.",
    "synthetic data با seed؛ pipeline حداقل۳ مدل، CV، confusion matrix و تحلیل۵ خطا.",
    "مدل A train=.99 val=.70 و B train=.85 val=.83؛ انتخاب اولیه؟",
    "B بر اساس validation؛ A نشانه overfit دارد؛ test هنوز محفوظ."
  ]
];

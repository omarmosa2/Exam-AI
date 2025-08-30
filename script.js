const quizData = [
    {question:"ما هو الهدف الأساسي من الذكاء الاصطناعي؟", options:["جعل الأجهزة تستهلك طاقة أقل","جعل الآلات تفكر وتتعلم مثل البشر","زيادة سرعة الإنترنت","تقليل حجم البيانات"], answer:1},
    {question:"أي من التالي لا يُعتبر فرعًا مباشرًا من الذكاء الاصطناعي؟", options:["تعلم الآلة","معالجة اللغة الطبيعية","تطوير الشبكات الكهربائية","الروبوتات"], answer:2},
    {question:"يُقصد بتعلم الآلة (Machine Learning):", options:["برمجة الآلة بسلوك ثابت","قدرة النظام على التعلم من البيانات","تخزين البيانات فقط","تحسين العتاد الحاسوبي"], answer:1},
    {question:"أي مما يلي يُعتبر مثالًا على الذكاء الاصطناعي في الحياة اليومية؟", options:["آلة حاسبة عادية","المساعد الصوتي مثل Siri","محرك كهربائي","برنامج تحرير نصوص"], answer:1},
    {question:"الفرق الأساسي بين الذكاء الاصطناعي القوي والضعيف هو:", options:["القوي له خوارزميات أسرع","القوي يحاكي التفكير البشري العام","الضعيف يستخدم بيانات أكثر","لا يوجد فرق"], answer:1},
    {question:"في الذكاء الاصطناعي، مصطلح 'Agent' يشير إلى:", options:["قاعدة بيانات","كيان قادر على اتخاذ قرارات","خوارزمية ضغط بيانات","لغة برمجة"], answer:1},
    {question:"أي من التالي مثال على 'نظام خبير'؟", options:["ChatGPT","MYCIN","Excel","Google Drive"], answer:1},
    {question:"خاصية 'التعلم العميق' (Deep Learning) تعتمد بشكل أساسي على:", options:["أشجار القرار","الشبكات العصبية العميقة","خوارزميات فرز","قواعد بيانات علائقية"], answer:1},
    {question:"الذكاء الاصطناعي الرمزي (Symbolic AI) يعتمد على:", options:["البيانات غير المهيكلة","القواعد المنطقية والرموز","الصور الرقمية","الإحصاء فقط"], answer:1},
    {question:"أي مما يلي ليس من تطبيقات الذكاء الاصطناعي؟", options:["التعرف على الوجوه","تحليل النصوص","الطباعة ثلاثية الأبعاد","القيادة الذاتية"], answer:2},

    // الجزء الثاني: خوارزميات الذكاء الاصطناعي
    {question:"أي خوارزمية تُستخدم للبحث عن أقصر مسار في الرسوم البيانية؟", options:["ID3","K-Means","Dijkstra","Apriori"], answer:2},
    {question:"خوارزمية 'A*' (A-Star) تُستخدم في:", options:["ضغط البيانات","إيجاد المسارات المثلى","معالجة النصوص","تقليل الضوضاء"], answer:1},
    {question:"خوارزمية 'K-Nearest Neighbors' تعتمد على:", options:["المسافة بين العينات","الشبكات العصبية","الأشجار العشوائية","الانحدار الخطي"], answer:0},
    {question:"خوارزمية 'Naive Bayes' مبنية على:", options:["نظرية الاحتمالات","الجبر الخطي","المنطق الرمزي","تحويل فورييه"], answer:0},
    {question:"أي خوارزمية من التالية تُعتبر خوارزمية 'تصنيف'؟", options:["K-Means","Decision Tree","Apriori","PageRank"], answer:1},
    {question:"خوارزمية 'Apriori' تستخدم في:", options:["التصنيف","قواعد الارتباط","التنبؤ الزمني","التحليل العنقودي"], answer:1},
    {question:"الفرق الأساسي بين Supervised و Unsupervised Learning هو:", options:["نوع البيانات المستخدمة","سرعة التنفيذ","لغة البرمجة","حجم الذاكرة"], answer:0},
    {question:"خوارزمية الانحدار الخطي (Linear Regression) تُستخدم من أجل:", options:["التنبؤ بقيم مستمرة","التصنيف فقط","العنقدة","إيجاد المسارات"], answer:0},
    {question:"خوارزمية 'Random Forest' تعتمد على:", options:["شجرة قرار واحدة","عدة أشجار قرار مجمعة","الشبكات العصبية","تحويل الصور"], answer:1},
    {question:"خوارزمية 'Gradient Descent' وظيفتها:", options:["تحسين معاملات النماذج","إيجاد المسارات","ضغط البيانات","تصفية الصور"], answer:0},
    {question:"خوارزمية 'Support Vector Machine' تُستخدم بشكل رئيسي في:", options:["التصنيف","العنقدة","استخراج الميزات","تحليل الصور"], answer:0},
    {question:"خوارزمية 'K-Means' تتطلب كمدخل:", options:["عدد المجموعات المراد تشكيلها","قيم الانحدار","بيانات نصية فقط","معاملات بايز"], answer:0},
    {question:"أي من الخوارزميات التالية تُستخدم بشكل واسع في محركات البحث؟", options:["Apriori","PageRank","Naive Bayes","K-Means"], answer:1},
    {question:"خوارزمية 'Minimax' تُستخدم في:", options:["الألعاب واتخاذ القرارات","التعرف على الصور","معالجة النصوص","ضغط البيانات"], answer:0},
    {question:"'Reinforcement Learning' يختلف عن Supervised Learning في أنه:", options:["يعتمد على المكافآت والعقوبات","لا يستخدم بيانات","أسرع دائمًا","لا يحتاج خوارزميات"], answer:0},
    {question:"خوارزمية 'ID3' مرتبطة بـ:", options:["بناء أشجار القرار","ضغط النصوص","تحليل الصور","الانحدار الخطي"], answer:0},
    {question:"خوارزمية 'Q-Learning' هي نوع من:", options:["التعلم المعزز","التعلم غير المراقب","التصنيف","تحليل الانحدار"], answer:0},
    {question:"في خوارزميات الذكاء الاصطناعي، كلمة 'Heuristic' تعني:", options:["قاعدة تقريبية لحل المشكلة","دقة تامة في الحساب","قاعدة بيانات","معادلة رياضية ثابتة"], answer:0},
    {question:"خوارزمية 'Perceptron' تُعتبر:", options:["نموذجًا للشبكة العصبية","خوارزمية تصنيف نصوص","خوارزمية ضغط","خوارزمية بحث"], answer:0},
    {question:"خوارزمية 'Genetic Algorithm' مستوحاة من:", options:["مبادئ التطور والانتقاء الطبيعي","نظرية بايز","قواعد المنطق","الجبر الخطي"], answer:0},

    // الجزء الثالث: الرؤية الحاسوبية
    {question:"الهدف الأساسي من الرؤية الحاسوبية هو:", options:["تحسين سرعة المعالج","تمكين الحاسوب من فهم الصور والفيديو","ضغط البيانات","تحليل النصوص"], answer:1},
    {question:"أي من التالي يُعتبر خطوة أولية في معالجة الصور؟", options:["التصنيف","تحويل الألوان","العنقدة","الانحدار"], answer:1},
    {question:"مصطلح 'Image Segmentation' يعني:", options:["تقسيم الصورة إلى مناطق ذات معنى","ضغط الصورة","تدوير الصورة","إزالة الضوضاء"], answer:0},
    {question:"أي خوارزمية تُستخدم في اكتشاف الحواف؟", options:["Naive Bayes","Canny","K-Means","Apriori"], answer:1},
    {question:"التعرف على الوجوه (Face Recognition) هو مثال على:", options:["تصنيف الصور","معالجة اللغة","ضغط البيانات","الانحدار"], answer:0},
    {question:"أي من المكتبات التالية تُستخدم بكثرة في الرؤية الحاسوبية؟", options:["TensorFlow","OpenCV","Pandas","SQL"], answer:1},
    {question:"تقنية 'OCR' تعني:", options:["التعرف البصري على الحروف","ضغط البيانات","خوارزمية مسارات","شبكة عصبية متكررة"], answer:0},
    {question:"مرشحات الصور (Filters) مثل Gaussian Filter تُستخدم من أجل:", options:["تحسين الصور وتقليل الضوضاء","زيادة حجم البيانات","تصنيف النصوص","معالجة الصوت"], answer:0},
    {question:"الشبكات العصبية الالتفافية (CNN) تُستخدم أساسًا في:", options:["معالجة الصور","تحليل النصوص","ضغط الفيديو","التعلم المعزز"], answer:0},
    {question:"أي من التطبيقات التالية يعتمد على الرؤية الحاسوبية؟", options:["التدقيق الإملائي","القيادة الذاتية","التنبؤ بالأسعار","التحليل الإحصائي"], answer:1},
    {question:"تقنية 'Feature Extraction' في الصور تهدف إلى:", options:["استخراج السمات المهمة من الصورة","زيادة دقة الصوت","ضغط الملفات","إزالة النصوص"], answer:0},
    {question:"في معالجة الصور، تحويل 'Grayscale' يعني:", options:["تحويل الصورة إلى الأبيض والأسود","تقطيع الصورة","ضغط الصورة","تدوير الصورة"], answer:0},
    {question:"أي خوارزمية تُستخدم للكشف عن الأجسام في الصور؟", options:["YOLO","Apriori","ID3","KNN"], answer:0},
    {question:"تقنية 'Image Augmentation' تعني:", options:["زيادة حجم بيانات الصور عبر تعديلات مثل التدوير والقص","ضغط الصور","تحليل النصوص","تحسين الصوت"], answer:0},
    {question:"الشبكات العصبية الالتفافية CNN تختلف عن الشبكات التقليدية في أنها:", options:["تحتوي طبقات التفاف (Convolution Layers)","أسرع فقط","لا تحتاج تدريب","لا تستخدم الصور"], answer:0},
    {question:"أي من هذه التقنيات يُستخدم في 'التعرف على المشاعر من الوجه'؟", options:["الرؤية الحاسوبية","معالجة النصوص","ضغط البيانات","الانحدار الخطي"], answer:0},
    {question:"تقنية 'Edge Detection' تساعد على:", options:["تحديد الحدود بين الأشياء في الصورة","ضغط البيانات","تصنيف النصوص","التعرف على الصوت"], answer:0},
    {question:"في الرؤية الحاسوبية، 'Bounding Box' يُستخدم من أجل:", options:["تحديد موقع كائن داخل الصورة","ضغط الصورة","تدوير الصورة","تغيير الألوان"], answer:0},
    {question:"أي من التطبيقات التالية مثال مباشر على OCR؟", options:["ترجمة النصوص من صورة","قيادة السيارة","التنبؤ بالطقس","تشغيل الروبوتات"], answer:0},
    {question:"تقنية 'Image Classification' تعني:", options:["تحديد فئة الصورة (مثل: قطة، كلب)","ضغط الصور","تقطيع الصور","زيادة الألوان"], answer:0},

    // الجزء الرابع: معالجة اللغات الطبيعية (NLP)
    {question:"الهدف الأساسي من معالجة اللغات الطبيعية هو:", options:["جعل الآلة تفهم النصوص والكلام البشري","ضغط البيانات النصية","تحسين الصور","تقليل استهلاك الطاقة"], answer:0},
    {question:"أي من التطبيقات التالية يُعتبر مثالًا على NLP؟", options:["الترجمة الآلية","التعرف على الصور","تحليل البيانات المالية","ضغط الفيديو"], answer:0},
    {question:"'Tokenization' في NLP تعني:", options:["تقسيم النص إلى كلمات أو رموز","ضغط النص","زيادة طول النص","حذف الكلمات"], answer:0},
    {question:"في NLP، تقنية 'Stemming' تعني:", options:["إرجاع الكلمة إلى جذرها","حذف النصوص","ضغط الملفات","ترجمة النص"], answer:0},
    {question:"ما وظيفة 'Stop Words Removal'؟", options:["إزالة الكلمات الشائعة غير المفيدة (مثل: في، على)","ضغط النصوص","زيادة عدد الكلمات","تقسيم الجمل"], answer:0},
    {question:"أي خوارزمية تُستخدم بكثرة في تصنيف النصوص؟", options:["Naive Bayes","Dijkstra","YOLO","Apriori"], answer:0},
    {question:"في نماذج اللغة، 'n-gram' يشير إلى:", options:["مجموعة متتابعة من الكلمات","ضغط الصور","تقسيم الفيديو","تحليل الأرقام"], answer:0},
    {question:"أي من التطبيقات التالية مثال على Sentiment Analysis؟", options:["تحديد إذا كانت المراجعة إيجابية أو سلبية","التعرف على الوجه","التنبؤ بالطقس","ضغط الصور"], answer:0},
    {question:"اختصار 'NLP' يعني:", options:["Neural Language Programming","Natural Language Processing","Numeric Logic Prediction","Neural Logic Processing"], answer:1},
    {question:"أحد أشهر نماذج اللغة هو:", options:["BERT","YOLO","OpenCV","Dijkstra"], answer:0},
    {question:"تقنية 'Word Embeddings' تُستخدم من أجل:", options:["تمثيل الكلمات كمتجهات عددية","ضغط النصوص","تقسيم الصور","تحسين الصوت"], answer:0},
    {question:"أي نموذج يُستخدم في الترجمة الآلية العصبية؟", options:["Transformer","Decision Tree","Random Forest","Apriori"], answer:0},
    {question:"تقنية 'Bag of Words' تعتمد على:", options:["تمثيل النصوص بعدد تكرار الكلمات","تحليل الصور","ضغط الملفات","تحليل الصوت"], answer:0},
    {question:"الفرق بين Lemmatization و Stemming هو أن Lemmatization:", options:["تُرجع الكلمة لشكلها الصحيح وفق القاموس","أسرع دائمًا","لا تستخدم قواعد لغوية","تعطي دائمًا نفس النتائج"], answer:0},
    {question:"في NLP، 'NER' تعني:", options:["Named Entity Recognition","Neural Embedding Regression","Natural Embedding Rules","None Entity Removal"], answer:0},
    {question:"أحد التحديات في NLP هو:", options:["الغموض الدلالي (Word Sense Ambiguity)","ضغط الصور","تصنيف الأجسام","تحسين المعالج"], answer:0},
    {question:"Chatbots (المحادثات التفاعلية) مبنية بشكل رئيسي على:", options:["NLP","Computer Vision","Data Mining","Regression"], answer:0},
    {question:"تقنية 'TF-IDF' تُستخدم في:", options:["قياس أهمية الكلمات داخل النصوص","ضغط البيانات","تحليل الصور","تحليل الصوت"], answer:0},
    {question:"في نماذج الترجمة، تقنية Attention تُستخدم من أجل:", options:["التركيز على الكلمات الأهم في السياق","ضغط النصوص","زيادة حجم البيانات","حذف الكلمات"], answer:0},
    {question:"أي من التطبيقات التالية لا يندرج تحت NLP؟", options:["التعرف على الكلام","تحليل المشاعر","الترجمة الآلية","التعرف على الوجوه"], answer:3},

    // الجزء الخامس: تحليل البيانات (Data Analysis)
    {question:"الهدف الأساسي من تحليل البيانات هو:", options:["زيادة حجم البيانات","استخراج أنماط ومعلومات مفيدة","تخزين البيانات فقط","ضغط الملفات"], answer:1},
    {question:"أي من هذه الأدوات يُستخدم عادة في تحليل البيانات؟", options:["Pandas","OpenCV","YOLO","TensorFlow"], answer:0},
    {question:"الفرق بين البيانات المهيكلة وغير المهيكلة هو أن البيانات المهيكلة:", options:["محفوظة في جداول ومنظمة","لا يمكن قراءتها","دائمًا نصوص فقط","دائمًا صور وفيديو"], answer:0},
    {question:"'Data Cleaning' تعني:", options:["إزالة الأخطاء والقيم المفقودة من البيانات","ضغط البيانات","تخزين البيانات","زيادة حجم البيانات"], answer:0},
    {question:"أي من التقنيات التالية تُستخدم لاختزال الأبعاد في البيانات؟", options:["PCA (Principal Component Analysis)","CNN","YOLO","RNN"], answer:0},
    {question:"في تحليل البيانات، 'Outlier' يشير إلى:", options:["قيمة شاذة بعيدة عن باقي القيم","متوسط القيم","أصغر قيمة","قيمة مفقودة"], answer:0},
    {question:"أحد أهم أهداف التحليل الاستكشافي للبيانات (EDA) هو:", options:["فهم التوزيعات والأنماط","ضغط الملفات","زيادة سرعة المعالج","تعديل الصور"], answer:0},
    {question:"أي مخطط يُستخدم غالبًا لعرض توزيع القيم؟", options:["Histogram","Pie Chart","Scatter Plot","Tree Diagram"], answer:0},
    {question:"في تحليل البيانات، مصطلح 'Correlation' يعني:", options:["العلاقة بين متغيرين","ضغط البيانات","توزيع القيم","جمع البيانات"], answer:0},
    {question:"في اختبار الفرضيات، 'p-value' تُستخدم من أجل:", options:["تحديد دلالة النتائج","ضغط البيانات","تمثيل الصور","زيادة حجم البيانات"], answer:0},
    {question:"تقنية 'Clustering' في تحليل البيانات تعني:", options:["تجميع البيانات المتشابهة في مجموعات","ضغط البيانات","تنظيف البيانات","إزالة القيم المفقودة"], answer:0},
    {question:"أي خوارزمية تُستخدم بكثرة في التجميع (Clustering)؟", options:["K-Means","Naive Bayes","Apriori","SVM"], answer:0},
    {question:"ما وظيفة 'Data Visualization'؟", options:["عرض البيانات بشكل رسومي يسهل فهمه","ضغط البيانات","زيادة دقة البيانات","تخزين البيانات"], answer:0},
    {question:"أداة 'Matplotlib' تُستخدم في:", options:["رسم المخططات البيانية","معالجة الصور","ضغط البيانات","استخراج النصوص"], answer:0},
    {question:"تقنية 'Normalization' في البيانات تعني:", options:["جعل القيم في نطاق محدد","إزالة البيانات","زيادة حجم البيانات","ضغط الملفات"], answer:0},
    {question:"ما الفرق بين التدريب (Training) والاختبار (Testing) في البيانات؟", options:["التدريب لبناء النموذج، والاختبار لتقييم أدائه","التدريب أسرع دائمًا","الاختبار يستخدم بيانات أكثر","لا فرق بينهما"], answer:0},
    {question:"مصطلح 'Big Data' يُشير إلى:", options:["بيانات ضخمة الحجم ومتنوعة","بيانات منظمة وصغيرة","بيانات صور فقط","بيانات صوت فقط"], answer:0},
    {question:"أحد أشهر أطر العمل لتحليل البيانات الضخمة هو:", options:["Hadoop","YOLO","OpenCV","TensorFlow"], answer:0},
    {question:"في تحليل البيانات، 'Regression Analysis' يُستخدم من أجل:", options:["التنبؤ بقيمة متغير مستمر","تصنيف الصور","ضغط البيانات","تقليل الأبعاد"], answer:0},
    {question:"تقنية 'Cross Validation' تُستخدم من أجل:", options:["تقييم دقة النماذج","تنظيف البيانات","ضغط النصوص","إزالة الضوضاء"], answer:0},
    {question:"أي مخطط مناسب لعرض العلاقة بين متغيرين عدديين؟", options:["Scatter Plot","Histogram","Pie Chart","Line Chart"], answer:0},
    {question:"'Missing Values' في البيانات تعني:", options:["بيانات غير مكتملة","بيانات شاذة","بيانات مضغوطة","بيانات مرئية"], answer:0},
    {question:"تقنية 'Feature Engineering' تعني:", options:["إنشاء ميزات جديدة من البيانات لزيادة دقة النموذج","ضغط البيانات","تنظيف البيانات","تقسيم البيانات"], answer:0},
    {question:"أي من المقاييس التالية يُستخدم لقياس دقة نموذج تصنيف؟", options:["Accuracy","MSE","Variance","Standard Deviation"], answer:0},
    {question:"في تحليل البيانات، 'Overfitting' يعني:", options:["النموذج ينجح في التدريب ويفشل في الاختبار","النموذج يفشل في التدريب فقط","النموذج سريع جدًا","لا يوجد علاقة"], answer:0},
    {question:"في المقابل، 'Underfitting' يعني:", options:["النموذج لا يتعلم الأنماط بشكل كاف","النموذج ممتاز في الاختبار","النموذج كبير جدًا","النموذج يحتوي ميزات كثيرة"], answer:0},
    {question:"تقنية 'Dimensionality Reduction' تساعد على:", options:["تقليل عدد المتغيرات مع الحفاظ على المعلومات","ضغط البيانات","زيادة حجم البيانات","تنظيف البيانات"], answer:0},
    {question:"أي من هذه المقاييس مناسب لقياس الخطأ في الانحدار؟", options:["Mean Squared Error (MSE)","Accuracy","Precision","Recall"], answer:0},
    {question:"في قواعد البيانات، 'SQL' تُستخدم من أجل:", options:["استرجاع وتحليل البيانات","ضغط الملفات","معالجة الصور","تشغيل الشبكات"], answer:0},
    {question:"أي من التالي ليس أداة لتحليل البيانات؟", options:["Pandas","NumPy","OpenCV","Matplotlib"], answer:2},
     // الجزء الأول: مفاهيم عامة في الذكاء الاصطناعي
    {question:"أي من التالي يُعتبر مثالاً على الذكاء الاصطناعي التوليدي؟", options:["ChatGPT","آلة حاسبة","محرك بحث تقليدي","Excel"], answer:0},
    {question:"الذكاء الاصطناعي الأخلاقي يركز على:", options:["زيادة سرعة المعالج","اتخاذ قرارات مسؤولة وآمنة","ضغط البيانات","تخزين البيانات"], answer:1},
    {question:"أي من الأنواع التالية للذكاء الاصطناعي موجودة؟", options:["ضعيف، قوي، عام","محدود، متوسط، عالي","صغير، متوسط، كبير","فرعي، شامل، عام"], answer:0},
    {question:"الذكاء الاصطناعي القابل للتفسير (Explainable AI) يُستخدم من أجل:", options:["تسريع الحاسوب","فهم سبب اتخاذ النموذج لقراراته","ضغط البيانات","تحليل النصوص"], answer:1},
    {question:"الفرق بين التعلم الآلي التقليدي والتعلم العميق هو:", options:["عدد البيانات المستخدمة","نوع الخوارزميات ووجود الشبكات العصبية العميقة","لغة البرمجة","سرعة المعالج"], answer:1},
    {question:"الروبوتات الذكية تعتمد على:", options:["الذكاء الاصطناعي","معالجة النصوص فقط","ضغط البيانات","الشبكات الاجتماعية"], answer:0},
    {question:"أي من التالي يُمثل تحديًا للذكاء الاصطناعي؟", options:["البيانات الضخمة","الغموض الدلالي","سرعة الشبكة","حجم التخزين"], answer:1},
    {question:"الأجهزة الذكية مثل السيارات الذاتية القيادة تعتمد على:", options:["الذكاء الاصطناعي","حاسوب عادي","معالجة الصور فقط","ضغط البيانات"], answer:0},
    {question:"الذكاء الاصطناعي في الألعاب يُستخدم لت:", options:["تحسين سلوك اللاعبين والخصوم","تحسين الصور","ضغط النصوص","زيادة سرعة التحميل"], answer:0},
    {question:"الذكاء الاصطناعي التكيفي (Adaptive AI) يعني:", options:["يتعلم ويعدل سلوكه حسب البيئة","سرعة المعالج أعلى","ضغط البيانات أسرع","يستخدم خوارزميات ثابتة"], answer:0},

    // الجزء الثاني: خوارزميات الذكاء الاصطناعي
    {question:"خوارزمية 'DBSCAN' تُستخدم في:", options:["العنقدة (Clustering)","تصنيف الصور","تحليل النصوص","ضغط البيانات"], answer:0},
    {question:"خوارزمية 'Linear Discriminant Analysis' تُستخدم في:", options:["تصنيف البيانات","العنقدة","ضغط الصور","التعرف على الصوت"], answer:0},
    {question:"خوارزمية 'Bellman-Ford' تُستخدم في:", options:["إيجاد أقصر المسارات في الرسوم البيانية","ضغط البيانات","تصنيف الصور","تحليل النصوص"], answer:0},
    {question:"خوارزمية 'Expectation-Maximization (EM)' تُستخدم في:", options:["التقدير الإحصائي للنماذج المختلطة","تحليل الصور","ضغط البيانات","تعليم الأطفال البرمجة"], answer:0},
    {question:"خوارزمية 'AdaBoost' تُستخدم في:", options:["تحسين أداء نماذج التصنيف","ضغط الصور","تحليل النصوص","التنبؤ بالطقس"], answer:0},
    {question:"خوارزمية 'Backpropagation' تُستخدم في:", options:["تدريب الشبكات العصبية","ضغط البيانات","تحليل النصوص","العنقدة"], answer:0},
    {question:"التعلم شبه المراقب (Semi-Supervised Learning) يعتمد على:", options:["بيانات مصنفة وغير مصنفة معًا","بيانات نصية فقط","صور فقط","بيانات صوتية فقط"], answer:0},
    {question:"خوارزمية 'RANSAC' تُستخدم في:", options:["تقدير النماذج مع وجود القيم الشاذة","ضغط الصور","تحليل النصوص","العنقدة"], answer:0},
    {question:"خوارزمية 't-SNE' تُستخدم في:", options:["تقليل الأبعاد للبيانات عالية الأبعاد","ضغط الصور","تحليل النصوص","تصنيف البيانات"], answer:0},
    {question:"خوارزمية 'LSTM' تُستخدم أساسًا في:", options:["نماذج التسلسل مثل النصوص والصوت","تصنيف الصور","ضغط البيانات","العنقدة"], answer:0},

    // الجزء الثالث: الرؤية الحاسوبية
    {question:"تقنية 'Semantic Segmentation' تهدف إلى:", options:["تحديد كل بكسل في الصورة لفئة معينة","ضغط الصورة","تقليل الأبعاد","تحليل النصوص"], answer:0},
    {question:"خوارزمية 'HOG (Histogram of Oriented Gradients)' تُستخدم في:", options:["استخراج ميزات من الصور","ضغط البيانات","تحليل النصوص","العنقدة"], answer:0},
    {question:"شبكات GAN تُستخدم في:", options:["توليد صور جديدة","تحليل النصوص","ضغط الملفات","العنقدة"], answer:0},
    {question:"تقنية 'Optical Flow' تُستخدم في:", options:["تتبع الحركة في الفيديو","ضغط البيانات","تصنيف النصوص","توليد النصوص"], answer:0},
    {question:"خوارزمية 'SIFT' تُستخدم في:", options:["استخراج الميزات في الصور","ضغط الملفات","تحليل النصوص","العنقدة"], answer:0},
    {question:"تقنية 'Pose Estimation' تهدف إلى:", options:["تحديد وضع الجسم في الصورة أو الفيديو","ضغط البيانات","تحليل النصوص","العنقدة"], answer:0},
    {question:"الشبكات العصبية المتكررة (RNN) تُستخدم في:", options:["تسلسل البيانات مثل الفيديو والنصوص","تصنيف الصور الثابتة","ضغط البيانات","تحليل الأبعاد"], answer:0},
    {question:"تقنية 'Image Super-Resolution' تهدف إلى:", options:["زيادة دقة الصورة","ضغط الصور","تصنيف النصوص","تحليل الفيديو"], answer:0},
    {question:"خوارزمية 'Faster R-CNN' تُستخدم في:", options:["الكشف عن الأجسام في الصور","ضغط البيانات","تحليل النصوص","العنقدة"], answer:0},
    {question:"تقنية 'Depth Estimation' في الرؤية الحاسوبية تهدف إلى:", options:["تقدير المسافات في الصور ثلاثية الأبعاد","ضغط الصور","تصنيف النصوص","تحليل الصوت"], answer:0},

    // الجزء الرابع: معالجة اللغات الطبيعية (NLP)
    {question:"تقنية 'BPE (Byte Pair Encoding)' تُستخدم في:", options:["تحسين تمثيل النصوص وتقليل حجم المفردات","ضغط الصور","تحليل الصوت","العنقدة"], answer:0},
    {question:"خوارزمية 'CRF (Conditional Random Fields)' تُستخدم في:", options:["تسلسل البيانات في NLP مثل NER","ضغط البيانات","تصنيف الصور","العنقدة"], answer:0},
    {question:"تقنية 'Transformer' تعتمد على:", options:["Attention Mechanism","ضغط النصوص","العنقدة","تحليل الصور"], answer:0},
    {question:"نماذج 'GPT' مبنية على:", options:["Transformer Decoder","شبكات عصبية تقليدية","K-Means","Apriori"], answer:0},
    {question:"خوارزمية 'Text Summarization' تهدف إلى:", options:["تلخيص النصوص الطويلة","ضغط الصور","تحليل الفيديو","العنقدة"], answer:0},
    {question:"تقنية 'Question Answering' تعتمد على:", options:["NLP وفهم النصوص","ضغط البيانات","تحليل الصور","العنقدة"], answer:0},
    {question:"خوارزمية 'Topic Modeling' تُستخدم في:", options:["استخراج المواضيع من النصوص","ضغط البيانات","تصنيف الصور","العنقدة"], answer:0},
    {question:"نماذج 'Word2Vec' و 'GloVe' تُستخدم في:", options:["تمثيل الكلمات كمتجهات عددية","ضغط النصوص","العنقدة","تحليل الفيديو"], answer:0},
    {question:"تقنية 'Language Modeling' تهدف إلى:", options:["تقدير احتمالية تتابع الكلمات","ضغط البيانات","تحليل الصور","العنقدة"], answer:0},
    {question:"خوارزمية 'Dependency Parsing' تُستخدم في:", options:["تحليل العلاقات النحوية بين الكلمات","ضغط البيانات","تصنيف الصور","العنقدة"], answer:0},

    // الجزء الخامس: تحليل البيانات
    {question:"تقنية 'Bootstrap Sampling' تُستخدم في:", options:["التقييم الإحصائي وإعادة العينة","ضغط البيانات","تحليل الصور","العنقدة"], answer:0},
    {question:"خوارزمية 'Isolation Forest' تُستخدم لاكتشاف:", options:["القيم الشاذة (Outliers)","ضغط البيانات","تصنيف الصور","العنقدة"], answer:0},
    {question:"مؤشر 'Silhouette Score' يُستخدم في:", options:["تقييم جودة التجميع (Clustering)","ضغط البيانات","تحليل النصوص","العنقدة"], answer:0},
    {question:"تقنية 'One-Hot Encoding' تُستخدم في:", options:["تمثيل البيانات الفئوية","ضغط الصور","تحليل النصوص","العنقدة"], answer:0},
    {question:"خوارزمية 'Gradient Boosting' تُستخدم في:", options:["تحسين نماذج التصنيف والانحدار","ضغط البيانات","تحليل الصور","العنقدة"], answer:0},
    {question:"مخطط 'Box Plot' يُستخدم لعرض:", options:["توزيع البيانات والقيم الشاذة","ضغط الصور","تحليل النصوص","العنقدة"], answer:0},
    {question:"تحليل 'PCA' يُستخدم في:", options:["تقليل الأبعاد مع الحفاظ على المعلومات","ضغط الصور","تحليل النصوص","العنقدة"], answer:0},
    {question:"تقنية 'Hierarchical Clustering' تُستخدم في:", options:["التجميع الهرمي للبيانات","ضغط الصور","تحليل النصوص","العنقدة"], answer:0},
    {question:"مؤشر 'R-squared' يُستخدم في:", options:["قياس جودة نموذج الانحدار","ضغط البيانات","تحليل النصوص","العنقدة"], answer:0},
    {question:"تقنية 'SMOTE' تُستخدم في:", options:["زيادة توازن الفئات في البيانات","ضغط الصور","تحليل النصوص","العنقدة"], answer:0},
    // ... يمكن استكمال 50 سؤال آخر بنفس النمط للوصول لـ100
];


let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const resultEl = document.getElementById('result');
const scoreEl = document.getElementById('score');

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = `${currentQuestion+1}. ${q.question}`;
    optionsEl.innerHTML = '';
    feedbackEl.textContent = '';
    q.options.forEach((opt, index) => {
        const li = document.createElement('li');
        li.textContent = opt;
        li.addEventListener('click', () => selectAnswer(index, li));
        optionsEl.appendChild(li);
    });
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.disabled = currentQuestion === quizData.length - 1;
}

function selectAnswer(index, li) {
    const correctIndex = quizData[currentQuestion].answer;
    if(index === correctIndex) {
        li.classList.add('correct');
        feedbackEl.textContent = 'إجابة صحيحة ✅';
        score++;
    } else {
        li.classList.add('wrong');
        feedbackEl.textContent = `إجابة خاطئة ❌، الإجابة الصحيحة: ${quizData[currentQuestion].options[correctIndex]}`;
    }
    Array.from(optionsEl.children).forEach(option => option.removeEventListener('click', selectAnswer));
}

prevBtn.addEventListener('click', () => {
    currentQuestion--;
    loadQuestion();
});

nextBtn.addEventListener('click', () => {
    if(currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        quizContainer = document.getElementById('quiz-container');
        quizContainer.classList.add('hidden');
        resultEl.classList.remove('hidden');
        scoreEl.textContent = score;
    }
});

loadQuestion();

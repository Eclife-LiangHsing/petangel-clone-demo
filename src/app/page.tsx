const demandCards = [
  ["/images/petangel/03-精緻修護保養.png", "寵物皮膚保養", "針對日常修護與局部整理需求，陪毛孩維持舒適細緻的照護節奏。"],
  ["/images/petangel/04-洗護清潔保養.png", "寵物洗護清潔", "洗澡、梳理與日常清潔照護，一次找齊毛孩洗護所需用品。"],
  ["/images/petangel/05-外出防蟲防護.png", "寵物驅蟲防護", "散步、旅行與戶外活動前後，日常防護更安心，外出整理也更方便。"],
  ["/images/petangel/06-居家除臭抑菌.png", "寵物環境除臭", "陪你整理沙發、地墊與活動空間，讓居家環境維持乾淨清爽更省心。"],
];

const entryCards = [
  ["狗狗跳蚤防護", "從散步外出到日常活動前後，幫狗狗做好基礎防護更安心。", "看狗狗推薦"],
  ["貓咪貓砂除臭", "從砂盆周邊到日常清潔，幫你減少異味殘留，維持貓咪空間舒適。", "看貓咪推薦"],
  ["寵物環境抑菌", "從地板、睡墊到活動空間整理，陪你把毛孩生活環境維持乾淨清爽。", "看環境清潔"],
];

const products = [
  ["外出散步首選", "蚤安防線 寵物防護噴霧(升級款) 150ml/500ml", "天然有機植萃成分，主打 12 小時日常防護，適合外出前後使用。", "NT$285", "NT$299"],
  ["好康超值組合", "蚤安防線 寵物防護噴霧(升級款) 500ml 4入組合 ※贈150ml除臭噴霧", "升級款 500ml 四入組，另贈 150ml 除臭噴霧，適合固定回購與家庭囤貨。", "NT$1,647", "NT$2,080"],
  ["鐵粉囤貨必買", "蚤安防線 寵物防護噴霧(升級款) 500ml 6入組合 ※贈500ml除臭噴霧", "升級款 500ml 六入組，另贈 500ml 除臭噴霧，適合多毛孩家庭集中補貨。", "NT$2,416", "NT$3,120"],
  ["居家日常防護", "寵物防蚤驅蟲噴霧 150ml/500ml", "天然精油溫和配方，適合短時外出與居家日常保養使用。", "NT$256", "NT$269"],
  ["補充瓶", "寵物防蚤驅蟲噴霧 500ml 補充瓶", "適合已有噴霧瓶的飼主回購補充，延續毛孩的日常外出防護。", "NT$756", "NT$840"],
  ["套組推薦", "夏日防蚤退癢3件套組", "寵物防護噴霧・防蚊凝膠・艾草洗毛精，夏日外出與居家照護一次補齊。", "NT$899", "NT$1,099"],
  ["植萃洗護", "寵物洗毛精-艾草防蚤驅蟲配方 500ml", "艾草植萃香氣，適合定期洗護，陪毛孩維持清爽舒適。", "NT$420", "NT$480"],
  ["空間守護", "寵物防蚊除臭凝膠100G", "草本非藥用凝膠，放在居家角落協助維持清新。", "NT$199", "NT$250"],
];

const reviews = [
  ["林小姐", "狗狗散步回來防護都會用，味道清爽，整理起來也很順手。"],
  ["陳先生", "家裡有貓也有狗，分類清楚，第一次買也不會看得很混亂。"],
  ["Yuna", "補充瓶很實用，固定使用時補貨比較方便，日常整理也更省事。"],
];

const features = [
  ["/images/petangel/07-寵物植萃洗護系列-icon.png", "寵物植萃洗護系列", "以植萃洗護為主，陪伴毛孩日常清潔與基礎照護。"],
  ["/images/petangel/08-寵物環境除臭系列-icon.png", "寵物環境除臭系列", "從空間整理到日常清潔，打造更舒適的人寵共居環境。"],
  ["/images/petangel/09-寵物精緻保養系列-icon.png", "寵物精緻保養系列", "針對日常保養與局部修護需求，細緻照護輕鬆挑選。"],
  ["/images/petangel/10-寵物免水洗清潔系列-icon.png", "寵物免洗清潔系列", "免水洗清潔與外出整理選品，日常維護更快速方便。"],
];

const articles = [
  ["/images/petangel/11-日常洗護文章.png", "日常洗護", "洗澡前後，清潔步驟怎麼安排？", "從梳理、洗護到吹乾，整理毛孩日常更有順序。"],
  ["/images/petangel/12-居家除味文章.png", "居家除味", "寵物家庭的空間整理小訣竅", "牆壁、地墊與生活角落，從日常小事開始整理。"],
  ["/images/petangel/13-外出清潔文章.png", "外出清潔", "散步包裡該準備哪些清潔用品？", "外出前做的簡單清單，幫你減少手忙腳亂。"],
];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (src: string) => `${basePath}${src}`;

export default function Home() {
  return (
    <main className="petangel-page">
      <div className="pa-demo-banner">Demo / 測試版：此頁為內部測試重建稿，非 PetAngel 官方網站。</div>
      <header className="pa-header">
        <a className="pa-logo" href="#"><img src={asset("/images/petangel/01-petangel-毛天使-寵物護理.png")} alt="petangel,毛天使,寵物護理" /></a>
        <nav className="pa-nav" aria-label="主選單">
          {['關於我們','商品一覽','狗狗專用','貓咪專用','活動專區','毛漲知識','客服中心'].map((item) => <a href="#" key={item}>{item}</a>)}
        </nav>
        <div className="pa-actions"><span>TW ｜ TWD</span><span>♡</span><span>🛒 0</span><span>☰</span></div>
      </header>

      <section className="pa-hero" aria-label="主視覺">
        <img src={asset("/images/petangel/02-image-2.jpg")} alt="毛天使寵物護理主視覺" />
      </section>

      <section className="pa-demand">
        <div className="pa-section-head"><h2>依需求快速選購</h2><p>先找情境，再挑適合的日常用品。</p></div>
        <div className="pa-demand-grid">{demandCards.map(([img,title,text]) => <article className="pa-demand-card" key={title}><img src={asset(img)} alt={title} /><h3>{title}</h3><p>{text}</p><a>查看分類</a></article>)}</div>
      </section>

      <section className="pa-story">
        <div><p className="eyebrow">PetAngel Care</p><h2>懂毛孩的生理需求，<br />更懂你對「家」的挑剔</h2></div>
        <div><p>我們深知，家不僅是你與毛孩的共處空間，更是最需要純淨的避風港。毛天使以「低敏植萃」為研發核心，排除有害化學添加，將繁瑣的居家清潔與寵物洗護，簡化為最純粹的日常陪伴。</p><ul><li>成分透明公開</li><li>第三方檢驗把關</li><li>MIT工廠製造</li></ul><button>了解我們的安心標準</button></div>
      </section>

      <section className="pa-entry"><div className="pa-section-head"><h2>毛孩用品怎麼挑？三大情境一次看懂</h2><p>這樣選不踩雷！毛友最愛的清潔指南</p></div><div className="pa-entry-grid">{entryCards.map(([title,text,cta]) => <article key={title}><h3>{title}</h3><p>{text}</p><a>{cta}</a></article>)}</div></section>

      <section className="pa-products"><p className="eyebrow">✦ 毛孩夏日防蟲大作戰</p><h2>寵物防蚤驅蟲推薦</h2><p className="sub">居家、散步、草地、外出後，為毛孩多一層日常守護</p><div className="pa-product-grid">{products.map(([tag,name,desc,price,old]) => <article className="pa-product" key={name}><span>{tag}</span><div className="pa-product-visual">PetAngel</div><h3>{name}</h3><p>{desc}</p><div className="price"><b>{price}</b><del>{old}</del></div><button>立即選購</button></article>)}</div></section>

      <section className="pa-reviews"><h2>消費者好評推薦</h2><div>{reviews.map(([name,text]) => <article key={name}><h3>{name}</h3><p className="stars">★★★★★</p><p>{text}</p></article>)}</div></section>

      <section className="pa-features">{features.map(([img,title,text]) => <article key={title}><img src={asset(img)} alt={`${title} icon`} /><h3>{title}</h3><p>{text}</p></article>)}</section>

      <section className="pa-articles"><h2>毛孩知識 / 精選文章</h2><div>{articles.map(([img,tag,title,text]) => <article key={title}><img src={asset(img)} alt={title} /><span>{tag}</span><h3>{title}</h3><p>{text}</p><a>閱讀更多</a></article>)}</div></section>

      <footer className="pa-footer">PetAngel 毛天使寵物護理專家</footer>
    </main>
  );
}

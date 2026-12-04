// ============================================================================
// Academic Personal Site Configuration
// Edit this single file to replace all placeholder text with your own details.
// Tip: Drop your own photo into `public/avatar.jpg` and set `avatar: '/avatar.jpg'`;
// CSS automatically crops it into a circle and renders it in monochrome.
// ============================================================================

export type SocialIconType =
  | 'cv'
  | 'email'
  | 'scholar'
  | 'orcid'
  | 'researchgate'
  | 'github'
  | 'linkedin'
  | 'x'
  | 'rss';

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconType;
  external?: boolean;
}

export interface NewsItem {
  date: string;
  /** Supports simple inline HTML links, e.g. <a href="...">Venue</a> */
  contentHtml: string;
}

export interface PublicationLink {
  label: string;
  href: string;
}

export interface PublicationItem {
  /** Unique anchor ID used to jump from Research pages to /publications/#id */
  id: string;
  title: string;
  /** Authors matching `authorSelfVariants` are automatically underlined */
  authors: string[];
  /** Co-first / equal-contribution authors (rendered with superscript †) */
  coFirstAuthors?: string[];
  /** Corresponding authors (rendered with superscript *) */
  correspondingAuthors?: string[];
  venue: string;
  /** Optional volume, issue, and page/article number (e.g. "37(20), 2420229") */
  volumeInfo?: string;
  year: number;
  /** Exact online publication date (YYYY-MM-DD), shown & sorted on /publications/ */
  onlineDate: string;
  month?: string;
  selected?: boolean;
  award?: string;
  links: PublicationLink[];
  bibtex?: string;
}

export interface ResearchProject {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  status: 'ongoing' | 'completed';
  roleLine: string;
  thumbnail: string;
  /** Default 'contain' keeps diagrams unclipped; 'cover' fills 16:10 frame cleanly for full-bleed artwork */
  thumbnailFit?: 'contain' | 'cover';
  heroImage?: string;
  heroCaption?: string;
  bodyHtml: string[];
  /** Matches PublicationItem.id values to auto-link key publications */
  keyPublicationIds: string[];
}

export interface ContactRow {
  label: string;
  valueHtml: string;
}

export interface ExperienceItem {
  period: string;
  location: string;
  role: string;
  organization: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  location: string;
  degree: string;
  degreeUrl?: string;
  institution: string;
  department: string;
  note?: string;
}

export interface AwardItem {
  year: string;
  title: string;
  organization: string;
  description?: string;
}

export interface PresentationItem {
  year: string;
  title: string;
  venue: string;
  type?: string;
}

export interface PatentItem {
  year: string;
  title: string;
  inventorsHtml: string;
  numberInfo: string;
}

export interface SkillRow {
  label: string;
  value: string;
}

export const SITE = {
  // Brand & URL
  url: 'https://gblll.com',
  handle: 'gblll',
  name: 'Zi-Bin Lin',
  /** Displayed on homepage H1 (e.g. "Zi-Bin Lin, PhD") */
  displayName: 'Zi-Bin Lin, PhD',
  /** Matched against publication author lists to underline your name (supports spelling variants) */
  authorSelfVariants: ['Zibin Lin', 'Zi-Bin Lin'],
  role: 'Researcher',
  affiliation: 'Huazhong University of Science and Technology',
  affiliationUrl: 'https://english.hust.edu.cn/',
  location: 'Wuhan, P.R. China',
  languages: 'Chinese (Native), English',
  lastUpdated: 'December 2026',

  // Portrait image (set showAvatar: true once your portrait photo is ready in `public/`)
  showAvatar: false,
  avatar: '/avatar.svg',
  avatarAlt: 'Portrait of Zi-Bin Lin',

  // CV PDF link (Google Drive share link or local path inside `public/`; leave empty '' for Print/PDF)
  cvPdfUrl:
    'https://drive.google.com/file/d/1YLMQQOw_QYVjTVcagRpAOOj0XZKfjXgr/view?usp=sharing',

  // Cloudflare Web Analytics public beacon token (active in production builds only)
  cloudflareAnalyticsToken: 'f5e6bff78cba4633909c3fae8b1a9cb9',

  // First-party Cloudflare Worker + D1 regional/city analytics endpoint (production only)
  geoStatsEndpoint: 'https://api.gblll.com/e',

  // SEO metadata
  title: 'Zi-Bin Lin, PhD',
  description:
    'Academic homepage of Zi-Bin Lin, PhD — medical ultrasound imaging, wearable & flexible ultrasonics, and acoustic wavefront engineering.',

  // Homepage Bio paragraphs (supports simple inline HTML links)
  bioHtml: [
    'Welcome! I am an ultrasound and acoustics researcher with expertise in acoustic metamaterials, ultrasonic device development, and wavefield engineering. I received my PhD in Physics from the <a href="https://acoustics-lab.hust.edu.cn/index.htm" target="_blank" rel="noopener noreferrer">Acoustic Metamaterials and Devices Laboratory</a> at <a href="https://english.hust.edu.cn/" target="_blank" rel="noopener noreferrer">Huazhong University of Science and Technology</a>, where I worked with <a href="https://scholar.google.com/citations?user=qHpUKWwAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Prof. Xue-Feng Zhu</a> and <a href="https://scholar.google.com/citations?user=mhuKjN0AAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Assoc. Prof. Yu-Gui Peng</a>. My research focuses on designing functional acoustic metastructures and flexible ultrasonic systems for high-resolution imaging, acoustic holography, and energy harvesting.',
    'Bridging physical modeling, inverse design, and experimental acoustics, I aim to translate advanced wavefront modulation concepts into compact, reliable ultrasonic technologies for biomedical imaging and sensing.',
    '<em>I am currently seeking a postdoctoral position in ultrasound and related areas. Please feel free to reach out via <a href="mailto:linzibin.edu@gmail.com" class="copy-email-link" data-copy-email="linzibin.edu@gmail.com" data-tooltip="Copy linzibin.edu@gmail.com">email</a>.</em>',
  ],

  // Research Interests (middot-separated concise keywords on homepage)
  researchInterests: [
    'Medical ultrasound imaging & beamforming',
    'Wearable & flexible ultrasonics',
    'Acoustic wavefront engineering',
    'Ultrasonic metamaterials & metasurfaces',
    'Computational acoustics & inverse design',
    'Physical AI',
  ],

  // Homepage & section display controls
  homeNewsLimit: 6,
  enableWriting: false,
  showWritingOnHome: false,

  // Contact note shown beneath the centered bottom social logos
  contactNote: 'The best way to reach me is by email.',
  email: 'linzibin.edu@gmail.com',

  // Clean Title-Case top navigation
  nav: [
    { label: 'About', href: '/' },
    { label: 'Research', href: '/research/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'Biography', href: '/biography/' },
    { label: 'News', href: '/news/' },
    // { label: 'Writing', href: '/writing/' }, // Temporarily hidden (rename src/pages/_writing -> writing to re-enable)
  ],

  // Centered monochrome bottom icon row on homepage
  socials: [
    {
      label: 'Curriculum Vitae (PDF)',
      href: 'https://drive.google.com/file/d/1YLMQQOw_QYVjTVcagRpAOOj0XZKfjXgr/view?usp=sharing',
      icon: 'cv',
      external: true,
    },
    { label: 'Email', href: 'mailto:linzibin.edu@gmail.com', icon: 'email', external: false },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=IVIUUVUAAAAJ&hl=en',
      icon: 'scholar',
      external: true,
    },
    {
      label: 'ORCID',
      href: 'https://orcid.org/0009-0005-8360-7952',
      icon: 'orcid',
      external: true,
    },
    {
      label: 'ResearchGate',
      href: 'https://www.researchgate.net/profile/Zibin-Lin',
      icon: 'researchgate',
      external: true,
    },
    { label: 'GitHub', href: 'https://github.com/gblll', icon: 'github', external: true },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/zibin-lin-2b40413b4/',
      icon: 'linkedin',
      external: true,
    },
  ] satisfies SocialLink[],

  // Full News Archive (homepage shows the newest `homeNewsLimit` items)
  news: [
    {
      date: 'Nov 27, 2026',
      contentHtml:
        'Launched my new personal academic website at <a href="https://gblll.com">gblll.com</a>!',
    },
    {
      date: 'Jun 30, 2026',
      contentHtml:
        'Graduated with a PhD in Physics from Huazhong University of Science and Technology and received the Outstanding Graduate Award. 🎓',
    },
    {
      date: 'Apr 23, 2026',
      contentHtml:
        'Successfully defended my PhD dissertation at Huazhong University of Science and Technology! 🎉',
    },
  ] satisfies NewsItem[],

  // Ordered list of publication IDs featured under `selected publications` on the homepage.
  // Keeping this separate lets you control exact homepage priority order independently of /publications/.
  selectedPublicationIds: [
    'lin2026echovision',
    'zhang2026sound',
    'zeng2025manifold',
  ] as string[],

  // Verified Publications from Google Scholar & Crossref (19 peer-reviewed articles, 2019–2026).
  publications: [
    // ==================== 2026 ====================
    {
      id: 'he2026moire',
      title: 'Moiré-driven skyrmion family',
      authors: [
        'Kuan He',
        'Meng-Han Li',
        'Shi-Da Fan',
        'Zi-Bin Lin',
        'Xiao-Ying Zhuang',
        'Cheng-Lin Han',
        'Li-Qun Chen',
        'Zhao-Dong Xu',
        'Xue-Feng Zhu',
        'Tian-Zhi Yang',
      ],
      coFirstAuthors: ['Kuan He', 'Meng-Han Li'],
      correspondingAuthors: ['Zhao-Dong Xu', 'Xue-Feng Zhu', 'Tian-Zhi Yang'],
      venue: 'Reports on Progress in Physics',
      volumeInfo: '89(8), 080502',
      year: 2026,
      onlineDate: '2026-08-04',
      month: 'Aug',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1088/1361-6633/ae8d52' },
      ],
      bibtex: `@article{he2026moire,
  title={Moir{\\'e}-driven skyrmion family},
  author={He, Kuan and Li, Meng-Han and Fan, Shi-Da and Lin, Zi-Bin and Zhuang, Xiao-Ying and Han, Cheng-Lin and Chen, Li-Qun and Xu, Zhao-Dong and Zhu, Xue-Feng and Yang, Tian-Zhi},
  journal={Reports on Progress in Physics},
  volume={89},
  number={8},
  pages={080502},
  year={2026},
  doi={10.1088/1361-6633/ae8d52}
}`,
    },
    {
      id: 'qiu2026super',
      title: 'Super-resolution pulse-echo imaging via 3D-printed phase-type acoustic meta-lens',
      authors: [
        'Ji-Fan Qiu',
        'Zong-Lin Li',
        'Long-Sheng Zeng',
        'Lai-Xin Huang',
        'Zi-Bin Lin',
        'Yong-Hao Wen',
        'Jian-Ri Chen',
        'Peng-Qi Li',
        'Xue-Feng Zhu',
        'Fei Li',
        'Hai-Rong Zheng',
      ],
      correspondingAuthors: ['Xue-Feng Zhu', 'Fei Li', 'Hai-Rong Zheng'],
      venue: 'Ultrasonics',
      volumeInfo: '164, 108055',
      year: 2026,
      onlineDate: '2026-03-14',
      month: 'Aug',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1016/j.ultras.2026.108055' },
      ],
      bibtex: `@article{qiu2026super,
  title={Super-resolution pulse-echo imaging via 3D-printed phase-type acoustic meta-lens},
  author={Qiu, Ji-Fan and Li, Zong-Lin and Zeng, Long-Sheng and Huang, Lai-Xin and Lin, Zi-Bin and Wen, Yong-Hao and Chen, Jian-Ri and Li, Peng-Qi and Zhu, Xue-Feng and Li, Fei and Zheng, Hai-Rong},
  journal={Ultrasonics},
  volume={164},
  pages={108055},
  year={2026},
  doi={10.1016/j.ultras.2026.108055}
}`,
    },
    {
      id: 'zhang2026sound',
      title:
        '3D Large-Scale Subwavelength-Resolution Sound Sheet Tomography Based on an Active and Programmable Circular Meta-Array',
      authors: [
        'Qiu-De Zhang',
        'Zi-Bin Lin',
        'Zhuo Chen',
        'Zhao-Hui Liu',
        'Jin-Lian He',
        'Jun-Jie Song',
        'Long-Sheng Zeng',
        'Liang Zhou',
        'Ming-Yue Ding',
        'Yu-Gui Peng',
        'Ming Yuchi',
        'Xue-Feng Zhu',
      ],
      coFirstAuthors: ['Qiu-De Zhang', 'Zi-Bin Lin', 'Zhuo Chen'],
      correspondingAuthors: ['Yu-Gui Peng', 'Ming Yuchi', 'Xue-Feng Zhu'],
      venue: 'Advanced Science',
      volumeInfo: '13(39), e20560',
      year: 2026,
      onlineDate: '2026-04-15',
      month: 'Jul',
      selected: true,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1002/advs.202520560' },
      ],
      bibtex: `@article{zhang2026sound,
  title={3D Large-Scale Subwavelength-Resolution Sound Sheet Tomography Based on an Active and Programmable Circular Meta-Array},
  author={Zhang, Qiu-De and Lin, Zi-Bin and Chen, Zhuo and Liu, Zhao-Hui and He, Jin-Lian and Song, Jun-Jie and Zeng, Long-Sheng and Zhou, Liang and Ding, Ming-Yue and Peng, Yu-Gui and Yuchi, Ming and Zhu, Xue-Feng},
  journal={Advanced Science},
  volume={13},
  number={39},
  pages={e20560},
  year={2026},
  doi={10.1002/advs.202520560}
}`,
    },
    {
      id: 'lin2026echovision',
      title:
        'Echo-vision: A Dual-Function Ultrasonic Platform for Acoustic Energy Harvesting and Varifocal Echo Imaging',
      authors: [
        'Zi-Bin Lin',
        'Ji-Zhen Liu',
        'Yu Hu',
        'Zong-Lin Li',
        'Peng-Qi Li',
        'Yu-Gui Peng',
        'Bin Li',
        'Xue-Feng Zhu',
      ],
      coFirstAuthors: ['Zi-Bin Lin', 'Ji-Zhen Liu', 'Yu Hu'],
      correspondingAuthors: ['Yu-Gui Peng', 'Bin Li', 'Xue-Feng Zhu'],
      venue: 'Advanced Energy Materials',
      volumeInfo: '16(15), e06618',
      year: 2026,
      onlineDate: '2026-02-08',
      month: 'Apr',
      selected: true,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1002/aenm.202506618' },
      ],
      bibtex: `@article{lin2026echovision,
  title={Echo-vision: A Dual-Function Ultrasonic Platform for Acoustic Energy Harvesting and Varifocal Echo Imaging},
  author={Lin, Zi-Bin and Liu, Ji-Zhen and Hu, Yu and Li, Zong-Lin and Li, Peng-Qi and Peng, Yu-Gui and Li, Bin and Zhu, Xue-Feng},
  journal={Advanced Energy Materials},
  volume={16},
  number={15},
  pages={e06618},
  year={2026},
  doi={10.1002/aenm.202506618}
}`,
    },
    {
      id: 'wang2026holography',
      title:
        'Three-dimensional underwater acoustic holography based on a genetic algorithm-optimized binary metasurface',
      authors: [
        'Si-Hao Wang',
        'Zi-Bin Lin',
        'Long-Sheng Zeng',
        'Yu-Gui Peng',
        'Xue-Feng Zhu',
      ],
      correspondingAuthors: ['Long-Sheng Zeng', 'Yu-Gui Peng', 'Xue-Feng Zhu'],
      venue: 'Physical Review Applied',
      volumeInfo: '25(3), 034082',
      year: 2026,
      onlineDate: '2026-03-26',
      month: 'Mar',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1103/wyx5-7bcx' },
      ],
      bibtex: `@article{wang2026holography,
  title={Three-dimensional underwater acoustic holography based on a genetic algorithm--optimized binary metasurface},
  author={Wang, Si-Hao and Lin, Zi-Bin and Zeng, Long-Sheng and Peng, Yu-Gui and Zhu, Xue-Feng},
  journal={Physical Review Applied},
  volume={25},
  number={3},
  pages={034082},
  year={2026},
  doi={10.1103/wyx5-7bcx}
}`,
    },

    // ==================== 2025 ====================
    {
      id: 'liu2025fresnel',
      title:
        'Efficient conversion of waterborne acoustic waves into electrical energy by using the phase-reversal Fresnel zone plate',
      authors: [
        'Ji-Zhen Liu',
        'Zi-Bin Lin',
        'Yong-Jing Li',
        'Yu-Gui Peng',
        'Bin Li',
        'Shi-Lin Yan',
        'Xue-Feng Zhu',
      ],
      coFirstAuthors: ['Ji-Zhen Liu', 'Zi-Bin Lin'],
      correspondingAuthors: ['Bin Li', 'Shi-Lin Yan', 'Xue-Feng Zhu'],
      venue: 'Ultrasonics',
      volumeInfo: '151, 107619',
      year: 2025,
      onlineDate: '2025-02-27',
      month: 'Jul',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1016/j.ultras.2025.107619' },
      ],
      bibtex: `@article{liu2025fresnel,
  title={Efficient conversion of waterborne acoustic waves into electrical energy by using the phase-reversal Fresnel zone plate},
  author={Liu, Ji-Zhen and Lin, Zi-Bin and Li, Yong-Jing and Peng, Yu-Gui and Li, Bin and Yan, Shi-Lin and Zhu, Xue-Feng},
  journal={Ultrasonics},
  volume={151},
  pages={107619},
  year={2025},
  doi={10.1016/j.ultras.2025.107619}
}`,
    },
    {
      id: 'zeng2025manifold',
      title:
        'High-Resolution Manifold Acoustic Holography Based on High-Pixel-Array Binary Metasurfaces',
      authors: [
        'Long-Sheng Zeng',
        'Zi-Bin Lin',
        'Zong-Lin Li',
        'Ye Yang',
        'Yu Hu',
        'Zhuo Chen',
        'Yu-Gui Peng',
        'Teng Ma',
        'Hai-Rong Zheng',
        'Xue-Feng Zhu',
      ],
      coFirstAuthors: ['Long-Sheng Zeng', 'Zi-Bin Lin', 'Zong-Lin Li', 'Ye Yang'],
      correspondingAuthors: ['Yu-Gui Peng', 'Teng Ma', 'Hai-Rong Zheng', 'Xue-Feng Zhu'],
      venue: 'Advanced Materials',
      volumeInfo: '37(20), 2420229',
      year: 2025,
      onlineDate: '2025-03-23',
      month: 'May',
      selected: true,
      award: 'Cover Feature, Advanced Materials (20/2025)',
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1002/adma.202420229' },
        { label: 'Cover', href: 'https://doi.org/10.1002/adma.202570145' },
      ],
      bibtex: `@article{zeng2025manifold,
  title={High-Resolution Manifold Acoustic Holography Based on High-Pixel-Array Binary Metasurfaces},
  author={Zeng, Long-Sheng and Lin, Zi-Bin and Li, Zong-Lin and Yang, Ye and Hu, Yu and Chen, Zhuo and Peng, Yu-Gui and Ma, Teng and Zheng, Hai-Rong and Zhu, Xue-Feng},
  journal={Advanced Materials},
  volume={37},
  number={20},
  pages={2420229},
  year={2025},
  doi={10.1002/adma.202420229}
}`,
    },

    // ==================== 2024 ====================
    {
      id: 'zheng2024superlens',
      title: 'Acoustic sub-wavelength imaging via a virtual super-lens',
      authors: [
        'Chen Zheng',
        'Long-Sheng Zeng',
        'Zong-Lin Li',
        'Zi-Bin Lin',
        'Peng Wu',
        'Tuo Liu',
        'Yu-Gui Peng',
        'Xue-Feng Zhu',
      ],
      coFirstAuthors: ['Chen Zheng', 'Long-Sheng Zeng'],
      correspondingAuthors: ['Tuo Liu', 'Yu-Gui Peng', 'Xue-Feng Zhu'],
      venue: 'Applied Physics Letters',
      volumeInfo: '125(20), 202201',
      year: 2024,
      onlineDate: '2024-11-11',
      month: 'Nov',
      selected: false,
      award: 'Featured Article, Applied Physics Letters',
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1063/5.0233793' },
      ],
      bibtex: `@article{zheng2024superlens,
  title={Acoustic sub-wavelength imaging via a virtual super-lens},
  author={Zheng, Chen and Zeng, Long-Sheng and Li, Zong-Lin and Lin, Zi-Bin and Wu, Peng and Liu, Tuo and Peng, Yu-Gui and Zhu, Xue-Feng},
  journal={Applied Physics Letters},
  volume={125},
  number={20},
  pages={202201},
  year={2024},
  doi={10.1063/5.0233793}
}`,
    },
    {
      id: 'hu2024moire',
      title:
        'Experimental investigation of acoustic moiré effect controlled by twisted bilayer gratings',
      authors: ['Yu Hu', 'Zi-Bin Lin', 'Zong-Lin Li', 'Yu-Gui Peng', 'Xue-Feng Zhu'],
      coFirstAuthors: ['Yu Hu', 'Zi-Bin Lin'],
      correspondingAuthors: ['Yu-Gui Peng', 'Xue-Feng Zhu'],
      venue: 'Ultrasonics',
      volumeInfo: '141, 107338',
      year: 2024,
      onlineDate: '2024-05-03',
      month: 'Jul',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1016/j.ultras.2024.107338' },
      ],
      bibtex: `@article{hu2024moire,
  title={Experimental investigation of acoustic moir{\\'e} effect controlled by twisted bilayer gratings},
  author={Hu, Yu and Lin, Zi-Bin and Li, Zong-Lin and Peng, Yu-Gui and Zhu, Xue-Feng},
  journal={Ultrasonics},
  volume={141},
  pages={107338},
  year={2024},
  doi={10.1016/j.ultras.2024.107338}
}`,
    },

    // ==================== 2023 ====================
    {
      id: 'lin2023metalens',
      title: 'Design of functional ultra-thin ultrasonic planar meta-lens based on genetic algorithm',
      authors: ['Zi-Bin Lin', 'Shao-Bo Zhu', 'Yu-Gui Peng', 'Xue-Feng Zhu'],
      correspondingAuthors: ['Shao-Bo Zhu', 'Xue-Feng Zhu'],
      venue: 'Chinese Science Bulletin',
      volumeInfo: '68(26), 3464–3471',
      year: 2023,
      onlineDate: '2023-06-12',
      month: 'Jun',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1360/tb-2023-0266' },
      ],
      bibtex: `@article{lin2023metalens,
  title={Design of functional ultra-thin ultrasonic planar meta-lens based on genetic algorithm},
  author={Lin, Zi-Bin and Zhu, Shao-Bo and Peng, Yu-Gui and Zhu, Xue-Feng},
  journal={Chinese Science Bulletin},
  volume={68},
  number={26},
  pages={3464--3471},
  year={2023},
  doi={10.1360/tb-2023-0266}
}`,
    },
    {
      id: 'yang2023nonlocal',
      title: 'Experimental Evidence of High-Efficiency Nonlocal Waterborne Acoustic Metasurfaces',
      authors: ['Tian Yang', 'Zi-Bin Lin', 'Tian-Zhi Yang'],
      correspondingAuthors: ['Tian-Zhi Yang'],
      venue: 'Advanced Engineering Materials',
      volumeInfo: '25(1), 2200805',
      year: 2023,
      onlineDate: '2022-07-24',
      month: 'Jan',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1002/adem.202200805' },
      ],
      bibtex: `@article{yang2023nonlocal,
  title={Experimental Evidence of High-Efficiency Nonlocal Waterborne Acoustic Metasurfaces},
  author={Yang, Tian and Lin, Zi-Bin and Yang, Tian-Zhi},
  journal={Advanced Engineering Materials},
  volume={25},
  number={1},
  pages={2200805},
  year={2023},
  doi={10.1002/adem.202200805}
}`,
    },

    // ==================== 2022 ====================
    {
      id: 'yang2022harvesting',
      title: 'Elastic Metasurface with Dual-Coupled Resonators for Highly Efficient Energy Harvesting',
      authors: ['Tian Yang', 'Zi-Bin Lin', 'Xue-Feng Zhu', 'Tian-Zhi Yang'],
      coFirstAuthors: ['Tian Yang', 'Zi-Bin Lin'],
      correspondingAuthors: ['Xue-Feng Zhu', 'Tian-Zhi Yang'],
      venue: 'Physical Review Applied',
      volumeInfo: '18(6), 064065',
      year: 2022,
      onlineDate: '2022-12-21',
      month: 'Dec',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1103/PhysRevApplied.18.064065' },
      ],
      bibtex: `@article{yang2022harvesting,
  title={Elastic Metasurface with Dual-Coupled Resonators for Highly Efficient Energy Harvesting},
  author={Yang, Tian and Lin, Zi-Bin and Zhu, Xue-Feng and Yang, Tian-Zhi},
  journal={Physical Review Applied},
  volume={18},
  number={6},
  pages={064065},
  year={2022},
  doi={10.1103/PhysRevApplied.18.064065}
}`,
    },
    {
      id: 'li2022bubble',
      title:
        'Underwater Transmitted Wavefront Manipulation Based on Bubble-Arrayed Acoustic Metasurfaces',
      authors: ['Zhi-Min Li', 'Zi-Bin Lin', 'Long-Sheng Zeng', 'Hao Wu', 'Xue-Feng Zhu'],
      correspondingAuthors: ['Zi-Bin Lin', 'Xue-Feng Zhu'],
      venue: 'Frontiers in Physics',
      volumeInfo: '10, 922010',
      year: 2022,
      onlineDate: '2022-06-29',
      month: 'Jun',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.3389/fphy.2022.922010' },
      ],
      bibtex: `@article{li2022bubble,
  title={Underwater Transmitted Wavefront Manipulation Based on Bubble-Arrayed Acoustic Metasurfaces},
  author={Li, Zhi-Min and Lin, Zi-Bin and Zeng, Long-Sheng and Wu, Hao and Zhu, Xue-Feng},
  journal={Frontiers in Physics},
  volume={10},
  pages={922010},
  year={2022},
  doi={10.3389/fphy.2022.922010}
}`,
    },
    {
      id: 'zeng2022sharpedge',
      title:
        'Far-field super-resolution focusing with weak side lobes and defect detection via an ultrasonic meta-lens of sharp-edge apertures',
      authors: ['Long-Sheng Zeng', 'Zhi-Min Li', 'Zi-Bin Lin', 'Hao Wu', 'Yu-Gui Peng', 'Xue-Feng Zhu'],
      correspondingAuthors: ['Yu-Gui Peng', 'Xue-Feng Zhu'],
      venue: 'Applied Physics Letters',
      volumeInfo: '120(20), 202202',
      year: 2022,
      onlineDate: '2022-05-17',
      month: 'May',
      selected: false,
      award: 'Featured Article & AIP Scilight',
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1063/5.0094606' },
        { label: 'Scilight', href: 'https://doi.org/10.1063/10.0011485' },
      ],
      bibtex: `@article{zeng2022sharpedge,
  title={Far-field super-resolution focusing with weak side lobes and defect detection via an ultrasonic meta-lens of sharp-edge apertures},
  author={Zeng, Long-Sheng and Li, Zhi-Min and Lin, Zi-Bin and Wu, Hao and Peng, Yu-Gui and Zhu, Xue-Feng},
  journal={Applied Physics Letters},
  volume={120},
  number={20},
  pages={202202},
  year={2022},
  doi={10.1063/5.0094606}
}`,
    },
    {
      id: 'lin2022topology',
      title: 'Topology optimization of single-groove acoustic metasurfaces using genetic algorithms',
      authors: ['Zi-Bin Lin', 'Wei Wang', 'Wei-Kai Xu', 'Tian-Zhi Yang'],
      correspondingAuthors: ['Wei Wang'],
      venue: 'Archive of Applied Mechanics',
      volumeInfo: '92(3), 961–969',
      year: 2022,
      onlineDate: '2022-02-03',
      month: 'Mar',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1007/s00419-021-02084-z' },
      ],
      bibtex: `@article{lin2022topology,
  title={Topology optimization of single-groove acoustic metasurfaces using genetic algorithms},
  author={Lin, Zi-Bin and Wang, Wei and Xu, Wei-Kai and Yang, Tian-Zhi},
  journal={Archive of Applied Mechanics},
  volume={92},
  number={3},
  pages={961--969},
  year={2022},
  doi={10.1007/s00419-021-02084-z}
}`,
    },

    // ==================== 2021 ====================
    {
      id: 'lin2021folding',
      title: 'Gradient folding metasurfaces with simultaneous phase and amplitude modulation',
      authors: ['Zi-Bin Lin', 'Wei-Kai Xu', 'Wei Wang', 'Sha-Sha Yuan'],
      correspondingAuthors: ['Wei-Kai Xu'],
      venue: 'Journal of Mechanical Science and Technology',
      volumeInfo: '35(12), 5495–5501',
      year: 2021,
      onlineDate: '2021-12-08',
      month: 'Dec',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1007/s12206-021-1121-z' },
      ],
      bibtex: `@article{lin2021folding,
  title={Gradient folding metasurfaces with simultaneous phase and amplitude modulation},
  author={Lin, Zi-Bin and Xu, Wei-Kai and Wang, Wei and Yuan, Sha-Sha},
  journal={Journal of Mechanical Science and Technology},
  volume={35},
  number={12},
  pages={5495--5501},
  year={2021},
  doi={10.1007/s12206-021-1121-z}
}`,
    },
    {
      id: 'lin2021modular',
      title:
        'Modular elastic metasurfaces with mass oscillators for transmitted flexural wave manipulation',
      authors: ['Zi-Bin Lin', 'Wei-Kai Xu', 'Cheng-Ming Xuan', 'Wu-Chao Qi', 'Wei Wang'],
      correspondingAuthors: ['Wei-Kai Xu'],
      venue: 'Journal of Physics D: Applied Physics',
      volumeInfo: '54(25), 255303',
      year: 2021,
      onlineDate: '2021-04-06',
      month: 'Jun',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1088/1361-6463/abee47' },
      ],
      bibtex: `@article{lin2021modular,
  title={Modular elastic metasurfaces with mass oscillators for transmitted flexural wave manipulation},
  author={Lin, Zi-Bin and Xu, Wei-Kai and Xuan, Cheng-Ming and Qi, Wu-Chao and Wang, Wei},
  journal={Journal of Physics D: Applied Physics},
  volume={54},
  number={25},
  pages={255303},
  year={2021},
  doi={10.1088/1361-6463/abee47}
}`,
    },

    // ==================== 2020 ====================
    {
      id: 'xu2020phononic',
      title:
        'Multi-objective topology optimization of two-dimensional multi-phase microstructure phononic crystals',
      authors: ['Wei-Kai Xu', 'Jin-Ying Ning', 'Zi-Bin Lin', 'Wu-Chao Qi', 'Hong-Liang Liu', 'Wei Wang'],
      correspondingAuthors: ['Wei-Kai Xu'],
      venue: 'Materials Today Communications',
      volumeInfo: '22, 100801',
      year: 2020,
      onlineDate: '2019-11-27',
      month: 'Mar',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1016/j.mtcomm.2019.100801' },
      ],
      bibtex: `@article{xu2020phononic,
  title={Multi-objective topology optimization of two-dimensional multi-phase microstructure phononic crystals},
  author={Xu, Wei-Kai and Ning, Jin-Ying and Lin, Zi-Bin and Qi, Wu-Chao and Liu, Hong-Liang and Wang, Wei},
  journal={Materials Today Communications},
  volume={22},
  pages={100801},
  year={2020},
  doi={10.1016/j.mtcomm.2019.100801}
}`,
    },

    // ==================== 2019 ====================
    {
      id: 'xu2019lamb',
      title: 'Anomalous refraction manipulation of Lamb waves using single-groove metasurfaces',
      authors: ['Wei-Kai Xu', 'Meng Zhang', 'Zi-Bin Lin', 'Cheng-Long Liu', 'Wu-Chao Qi', 'Wei Wang'],
      correspondingAuthors: ['Wei-Kai Xu'],
      venue: 'Physica Scripta',
      volumeInfo: '94(10), 105807',
      year: 2019,
      onlineDate: '2019-08-06',
      month: 'Oct',
      selected: false,
      links: [
        { label: 'Link to paper', href: 'https://doi.org/10.1088/1402-4896/ab2b01' },
      ],
      bibtex: `@article{xu2019lamb,
  title={Anomalous refraction manipulation of Lamb waves using single-groove metasurfaces},
  author={Xu, Wei-Kai and Zhang, Meng and Lin, Zi-Bin and Liu, Cheng-Long and Qi, Wu-Chao and Wang, Wei},
  journal={Physica Scripta},
  volume={94},
  number={10},
  pages={105807},
  year={2019},
  doi={10.1088/1402-4896/ab2b01}
}`,
    },
  ] satisfies PublicationItem[],

  // Research Projects (displayed as 3-column grid on /research/ + individual detail pages)
  research: [
    {
      slug: 'wearable-transcranial-ultrasound',
      title: 'Wearable & Flexible Transcranial Ultrasound',
      subtitle:
        'Conformable ultrasonic transducers and acoustic field characterization for transcranial focusing.',
      summary:
        'Conformable, self-powered ultrasonic devices and experimental field characterization for wearable transcranial focusing',
      status: 'ongoing',
      roleLine: 'Researcher · Huazhong University of Science and Technology',
      thumbnail: '/projects/transcranial-ultrasound.svg',
      bodyHtml: [
        'Transcranial focused ultrasound provides a non-invasive route for neuromodulation and brain therapy, yet strong phase aberration and attenuation across the curved, heterogeneous human skull make reliable focusing difficult. Conventional setups also rely on bulky, rigid transducers and water-bath coupling, restricting use to fixed laboratory or clinical settings.',
        'Building on flexible piezoelectric-elastomer device fabrication and passive wavefront control, this ongoing work explores conformable, self-powered ultrasonic transducers for transcranial focusing, alongside hydrophone-based acoustic field characterization of multi-element wearable helmet prototypes across skull phantoms.',
      ],
      keyPublicationIds: [],
    },
    {
      slug: '4d-ice-metalens-optimization',
      title: 'Acoustic Metalens Optimization for 4D ICE',
      subtitle:
        'Miniature acoustic lens design for catheter-based 4D intracardiac echocardiography.',
      summary:
        'Miniature acoustic metalens optimization to improve deep-field focusing and SNR in 4D intracardiac echocardiography',
      status: 'ongoing',
      roleLine: 'Technical Consultant · Shenzhen CardioACC Ltd.',
      thumbnail: '/projects/4d-ice-metalens.svg',
      bodyHtml: [
        'Catheter-based four-dimensional intracardiac echocardiography (4D ICE) enables real-time volumetric imaging from within the heart during structural cardiac interventions. Packing a two-dimensional matrix array inside a millimeter-scale catheter tip, however, strictly limits the active aperture, leading to rapid beam divergence and reduced signal-to-noise ratio (SNR) at deeper cardiac targets.',
        'In this ongoing industry collaboration, we model and optimize miniature acoustic metalenses at the probe aperture to improve deep-field focusing and echo SNR within tight catheter thickness, bandwidth, and attenuation constraints.',
      ],
      keyPublicationIds: [],
    },
    {
      slug: 'sound-sheet-ultrasound-tomography',
      title: '3D Sound-Sheet Ultrasound Tomography',
      subtitle:
        'A 2,048-channel circular meta-array with cylindrical acoustic lenses for 3D musculoskeletal ultrasound tomography.',
      summary:
        '2,048-channel circular meta-array with sound-sheet beam shaping and DMAS reconstruction for 3D musculoskeletal imaging',
      status: 'completed',
      roleLine: 'Ph.D. Research · Huazhong University of Science and Technology',
      thumbnail: '/projects/sound-sheet-usct.webp',
      bodyHtml: [
        'Conventional linear and convex ultrasound probes have a restricted angular view and operator-dependent variability, whereas circular ultrasound computed tomography (USCT) systems often face trade-offs among channel count, out-of-plane elevational slice thickness, and acquisition time. To address this, we developed an active, programmable 2,048-channel circular meta-array (eight 256-element segments operating at 2.5 MHz) integrated with molded silicone cylindrical acoustic lenses. Each element radiates a wide-angle (~80&deg;) point-like wave in the horizontal plane while confining the vertical beam into a thin sound sheet (~1 mm, or ~3.5&lambda;).',
        'Combining full-matrix echo acquisition with coherence-weighted delay-multiply-and-sum (DMAS) beamforming, the system achieves ~0.8&lambda; in-plane resolution across an imaging depth exceeding 350&lambda;, with single-slice acquisition and reconstruction completed in ~0.125 s. Sequentially stacking cross-sectional slices reconstructs 3D wire phantoms, fine 3D-printed structures, and <em>in vivo</em> human limb soft tissues and musculoskeletal anatomy.',
      ],
      keyPublicationIds: ['zhang2026sound'],
    },
    {
      slug: 'echo-vision-flexible-ultrasound',
      title: 'Echo-Vision Flexible Ultrasonic Platform',
      subtitle:
        'Mechanically reconfigurable PVDF transducer, stretchable metalens, and iris for acoustic energy harvesting and varifocal echo imaging.',
      summary:
        'Dual-mode ultrasonic platform combining a flexible PVDF source, stretchable metalens, and mechanical iris for energy harvesting and varifocal imaging',
      status: 'completed',
      roleLine: 'Ph.D. Research · Huazhong University of Science and Technology',
      thumbnail: '/projects/echo-vision.webp',
      bodyHtml: [
        'Compact ultrasonic devices usually treat wavefront control and wireless energy harvesting in separate, rigid architectures with fixed focal lengths. Drawing on ocular accommodation, we developed Echo-vision, a mechanically reconfigurable prototype that combines a broadband flexible PVDF transducer (1.35 MHz center frequency, 142% &minus;6 dB fractional bandwidth, backed by a tungsten/PDMS damping composite and encapsulated in PDMS), a stretchable PDMS metalens patterned with concentric tungsten/PDMS damping rings, and a 3D-printed mechanical iris.',
        'The prototype operates sequentially in two modes. In receive-only energy-harvesting mode at 1.5 MHz, lens-focused ultrasound charges five 1,000 &mu;F capacitors to 2.25 V (10 &mu;C/s average charging rate), providing enough power to illuminate a micro-LED and drive a micro-motor; in a companion study, a phase-reversal Fresnel zone plate increased underwater receiver output power by 141% over a conventional zone plate to drive a small propeller. In transmit–receive imaging mode, rotating the iris radially stretches the metalens (stretch ratio 1.0–1.3) to shift the focal length continuously from 10 to 20 mm, enabling raster-scanned pulse-echo reconstructions with ~0.8&lambda; lateral and ~1&lambda; axial resolution.',
      ],
      keyPublicationIds: ['lin2026echovision', 'liu2025fresnel'],
    },
    {
      slug: 'ultrasonic-metasurfaces-holography',
      title: 'Ultrasonic Metasurfaces for Holography & Subwavelength Focusing',
      subtitle:
        'High-pixel binary metasurfaces and planar acoustic lenses for underwater holography and subwavelength focusing.',
      summary:
        'High-pixel binary metasurfaces and acoustic metalenses for multi-plane underwater holography and subwavelength focusing',
      status: 'completed',
      roleLine: 'Ph.D. Research · Huazhong University of Science and Technology',
      thumbnail: '/projects/manifold-holography.webp',
      thumbnailFit: 'cover',
      bodyHtml: [
        'Conventional acoustic holography mostly relies on iterative angular-spectrum phase retrieval and 3D-printed phase plates, whereas binary amplitude masks have traditionally struggled to reconstruct multi-depth or multi-frequency fields. To overcome this limitation, we combined forward angular-spectrum propagation (with zero-padding and transfer functions) and genetic-algorithm optimization to design ultrathin binary metasurfaces directly in "0" (solid) and "1" (hole) unit cells without phase-to-amplitude conversion. Fabricated on thin metal sheets via picosecond UV laser cutting (10 &mu;m accuracy, >90,000 pixels with 83 &times; 83 &mu;m&sup2; unit cells), the metasurfaces experimentally projected underwater dual-depth, dual-frequency (2 and 3 MHz), and intricate high-resolution acoustic holograms, and were further extended to 3D underwater target holography.',
        'Alongside holographic patterning, related studies explored subwavelength ultrasonic focusing and imaging across complementary mechanisms: genetic-algorithm finite-element design of ultrathin aluminum planar metalenses for sidelobe-suppressed focusing (~0.5&lambda; FWHM) and acoustic bottle beams in simulation; 3D-printed phase metalenses for pulse-echo imaging; sharp-edge aperture metalenses (5 MHz) for weak-sidelobe far-field focusing and ~200 &mu;m defect detection; and spatial-spectrum evanescent-wave amplification acting as a lensless virtual super-lens.',
      ],
      keyPublicationIds: [
        'wang2026holography',
        'qiu2026super',
        'zeng2025manifold',
        'zheng2024superlens',
        'lin2023metalens',
        'zeng2022sharpedge',
      ],
    },
  ] satisfies ResearchProject[],

  // Biography / CV Structured Data (rendered in 7 modular cards with Sticky TOC)
  biography: {
    contact: [
      { label: 'Name', valueHtml: 'Zi-Bin Lin' },
      { label: 'Title', valueHtml: 'Researcher' },
      { label: 'Email', valueHtml: '<a href="mailto:linzibin.edu@gmail.com">linzibin.edu@gmail.com</a>' },
      { label: 'Languages', valueHtml: 'Chinese (native), English (fluent)' },
    ] satisfies ContactRow[],

    experience: [
      {
        period: '2026 - PRESENT',
        location: 'Wuhan, P.R. China',
        role: 'Researcher',
        organization: 'Huazhong University of Science and Technology',
        summary:
          'Researcher in the School of Physics, working with Prof. Xue-Feng Zhu and Assoc. Prof. Yu-Gui Peng on transcranial focused ultrasound, self-powered flexible ultrasonic devices, and wearable acoustic systems.',
        highlights: [
          'Self-powered flexible ultrasonic devices for transcranial focusing',
          'Experimental acoustic characterization of wearable transcranial ultrasound helmet systems',
        ],
      },
      {
        period: '2026 - PRESENT',
        location: 'Remote',
        role: 'Technical Consultant',
        organization: 'Shenzhen CardioACC Ltd.',
        summary:
          'Technical Consultant optimizing acoustic metalenses for four-dimensional intracardiac echocardiography (4D ICE) under practical hardware constraints.',
        highlights: [
          'Acoustic metalens design for 4D intracardiac echocardiography (4D ICE)',
        ],
      },
      {
        period: '2021 - 2022',
        location: 'Shenyang, P.R. China',
        role: 'Research Assistant',
        organization: 'Northeastern University',
        summary:
          'Research Assistant in the School of Mechanical Engineering, working with Prof. Tian-Zhi Yang on nonlocal acoustic metasurfaces and elastic-wave energy harvesting.',
        highlights: [
          'Nonlocal waterborne acoustic metasurfaces for high-efficiency wavefront control',
          'Dual-coupled elastic metasurfaces for flexural-wave energy harvesting',
        ],
      },
    ] satisfies ExperienceItem[],

    education: [
      {
        period: '2022 - 2026',
        location: 'Wuhan, P.R. China',
        degree: 'Ph.D.',
        degreeUrl: 'https://english.hust.edu.cn/',
        institution: 'Huazhong University of Science and Technology',
        department: 'Physics',
      },
      {
        period: '2018 - 2021',
        location: 'Shenyang, P.R. China',
        degree: 'M.S.',
        degreeUrl: 'https://en.sau.edu.cn/',
        institution: 'Shenyang Aerospace University',
        department: 'Mechanics',
      },
      {
        period: '2012 - 2016',
        location: 'Shenyang, P.R. China',
        degree: 'B.S.',
        degreeUrl: 'https://en.sau.edu.cn/',
        institution: 'Shenyang Aerospace University',
        department: 'Engineering Mechanics',
      },
    ] satisfies EducationItem[],

    awards: [
      {
        year: '2026',
        title: 'Outstanding Emerging Scholar Award & Best Poster Award',
        organization: 'The 5th China Metamaterials Conference (CMMC 2026)',
      },
      {
        year: '2026',
        title: 'Outstanding Graduate',
        organization: 'Huazhong University of Science and Technology',
      },
      {
        year: '2025',
        title: 'National Scholarship',
        organization: 'Ministry of Education of P.R. China',
      },
      {
        year: '2025',
        title: 'Merit Student Award',
        organization: 'Huazhong University of Science and Technology',
      },
      {
        year: '2024',
        title: 'Outstanding Emerging Scholar Award',
        organization: 'The 3rd China Metamaterials Conference (CMMC 2024)',
      },
      {
        year: '2024',
        title: 'Science & Technology Innovation Scholarship',
        organization: 'Huazhong University of Science and Technology',
      },
      {
        year: '2022–2026',
        title: 'Doctoral Student Scholarship',
        organization: 'Huazhong University of Science and Technology',
      },
    ] satisfies AwardItem[],

    presentations: [
      {
        year: '2026',
        title: '3D Ultrasound Tomography Based on a Circular Active Meta-array',
        venue: 'The 5th China Metamaterials Conference (CMMC 2026), Jinan, P.R. China · May 2026',
        type: 'Oral & Poster Presentation',
      },
      {
        year: '2025',
        title: 'Metalens-based Ultrasonic Energy Harvesting and Varifocal Imaging',
        venue: '2025 National Conference on Acoustics, Nanchang, P.R. China · Nov 2025',
        type: 'Oral Presentation',
      },
      {
        year: '2025',
        title: 'EchoVision: An Ultrasonic System for Energy Harvesting and Echo Imaging',
        venue: 'International Congress on Ultrasonics (ICU 2025), Paderborn, Germany · Sep 2025',
        type: 'Poster Presentation',
      },
      {
        year: '2025',
        title: 'Efficient acoustic energy harvesting via the Phase Reversal FZP',
        venue: 'International Symposium on Nonlinear Acoustics (ISNA 2025), Nanjing, P.R. China · Jul 2025',
        type: 'Oral Presentation',
      },
      {
        year: '2024',
        title: 'Design and Optimization of Ultrathin Planar Metalens',
        venue: 'The 3rd China Metamaterials Conference (CMMC 2024), Wuzhen, P.R. China · May 2024',
        type: 'Oral Presentation',
      },
    ] satisfies PresentationItem[],

    patents: [
      {
        year: '2025',
        title: 'Device and System for Ultrasonic Energy Harvesting and Echo Imaging',
        inventorsHtml: 'Xue-Feng Zhu, <u>Zi-Bin Lin</u>, Yu-Gui Peng, Ji-Zhen Liu, and Yu Hu',
        numberInfo: 'Chinese Invention Patent, Application No. 202512027716.1',
      },
      {
        year: '2025',
        title:
          'A Method for Holographic Acoustic Field Reconstruction Based on Amplitude Modulation and Forward Optimization',
        inventorsHtml: 'Xue-Feng Zhu, Yu-Gui Peng, Long-Sheng Zeng, <u>Zi-Bin Lin</u>, and Zong-Lin Li',
        numberInfo: 'Chinese Invention Patent, Application No. 202510275237.9',
      },
      {
        year: '2022',
        title: 'A Multifunctional Portable Acoustic Device',
        inventorsHtml: 'Xue-Feng Zhu, Peng-Qi Li, Zong-Lin Li, and <u>Zi-Bin Lin</u>',
        numberInfo: 'Chinese Invention Patent, Grant No. ZL 2022 1 0651453.5 (CN115190409B)',
      },
    ] satisfies PatentItem[],

    skills: [
      {
        label: 'Simulation & Computing',
        value:
          'Multiphysics modeling (COMSOL), ultrasound simulation (k-Wave, j-Wave, Field II, Stride), metalens & acoustic front-end optimization (genetic algorithms, neural networks), beamforming & 3D image reconstruction (MATLAB, Python, Amira)',
      },
      {
        label: 'Experimental Techniques',
        value:
          'Active/passive flexible ultrasonic device & metamaterial fabrication, pulse-echo characterization (JSR DPR300), 3D hydrophone scanning & acoustic field mapping (Precision Acoustics UMS, Brüel & Kjær), pulse-sequence programming (S-Sharp Prodigy)',
      },
      {
        label: 'CAD & Visualization',
        value:
          'Mechanical CAD & 3D modeling (SolidWorks, Shapr3D, Cinema 4D), data analysis (Origin), scientific rendering & illustration (KeyShot Studio, Adobe Illustrator, Photoshop)',
      },
    ] satisfies SkillRow[],

    interests: [
      {
        label: 'Sports',
        value: 'Badminton, basketball, table tennis, swimming',
      },
      {
        label: 'Music & Media',
        value: 'Accordion, video editing, music production',
      },
    ] satisfies SkillRow[],
  },
};

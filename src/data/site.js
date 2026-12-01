import { FiBookOpen, FiGlobe, FiGrid, FiMessageCircle, FiExternalLink, FiVideo, FiGithub } from 'react-icons/fi'
import { SiBilibili, SiTiktok } from 'react-icons/si'
import statsData from './stats.json'

/*
 * 站点内容集中在这里：改文案、换视频、加群都只动这个文件，组件只负责怎么展示。
 * 粉丝数来自 src/data/stats.json（scripts/fetch-stats.mjs 自动抓取，别在这里写死）。
 */

const FAN_COUNT = statsData.follower
const FAN_TEXT = FAN_COUNT >= 10000 ? `${(FAN_COUNT / 10000).toFixed(2)}万` : FAN_COUNT.toLocaleString('en-US')
const FAN_UPDATED = statsData.updatedAt ? `，更新于 ${statsData.updatedAt}` : ''

export const profile = {
  name: '天真SkyerNovie',
  avatar: '/images/avatar.webp',
  tagline: 'Minecraft 实况主 · 模组游戏达人',
  schedule: '每晚 20:00 – 22:00 直播',
  note: '特殊情况可能暂停，详见 B 站动态或 QQ 群通知',
  socials: [
    { key: 'bili', label: 'B站主页', url: 'https://space.bilibili.com/25770857', icon: SiBilibili, variant: 'primary' },
    { key: 'live', label: '直播间', url: 'https://live.bilibili.com/303427', icon: FiVideo, variant: 'secondary' },
    { key: 'qq', label: 'QQ群', url: 'https://qm.qq.com/q/xa0u5yocV4', icon: FiMessageCircle, variant: 'secondary' },
    { key: 'douyin', label: '抖音', url: 'https://v.douyin.com/TCPDQ1sFpEA/', icon: SiTiktok, variant: 'secondary' },
  ],
}

/*
 * 「3 天 / 期」的说明：这句话是主播自己在直播间说的，跟站长无关。
 * 站长只是听信了谗言、照搬了口头承诺。经核对，主播自己的 B 站简介写的是
 * 「视频 3–4 天更新」，前后口径本就不一致——真要追责，请批判主播。
 */
export const statsNote =
  '※「3 天 / 期」为主播本人在直播间所述，与本站站长无任何关系，站长只是听信了谗言。' +
  '经核对，主播自己的 B 站简介写的是「视频 3–4 天更新」，口径前后并不一致；' +
  '若实际更新节奏与该说法不符，请批判主播，别批判站长。'

export const stats = [
  {
    key: 'fans',
    icon: 'grass',
    value: FAN_TEXT,
    label: 'B站粉丝',
    compact: false,
    tipTitle: '数据说明',
    tipTone: 'accent',
    tip: `粉丝数为 ${FAN_COUNT.toLocaleString('en-US')}${FAN_UPDATED}。该数字不是实时更新的，只在每次部署时从 B 站（哔哩哔哩）抓取一次快照，也只同步哔哩哔哩这一侧的数据。`,
  },
  { key: 'series', icon: 'diamond', value: '《格雷空岛》', label: '主要系列', compact: true },
  {
    key: 'rate',
    icon: 'gold',
    value: '3 天 / 期',
    label: '更新频率',
    compact: false,
    tipTitle: '重点提示',
    tipTone: 'gold',
    tip: statsNote,
  },
  { key: 'field', icon: 'redstone', value: '整合包实况', label: '核心领域', compact: true },
]

export const videos = [
  {
    key: 'ep2',
    tag: '模块化',
    badge: '完结',
    title: '模块化巅峰神包！开局送AE，做出创造飞行！新星工程',
    desc: '模块化巅峰整合包实况，开局赠送 AE 系统，一步到位做出创造飞行！',
    image: '/images/video2.webp',
    url: 'https://www.bilibili.com/video/BV1tWVh6NEtz',
    views: '7.7万',
    tone: 'diamond',
  },
  {
    key: 'ep3',
    tag: '蜜蜂空岛',
    badge: '完结',
    title: '资源蜜蜂版无中生有 开局送创造马达！蜂蜂空坊',
    desc: '蜜蜂版无中生有整合包实况，开局赠送创造马达，开启蜂蜂空坊全新系列冒险！',
    image: '/images/video3.webp',
    url: 'https://www.bilibili.com/video/BV1xeSRBpEt9',
    views: '6.1万',
    tone: 'gold',
  },
  {
    key: 'col1',
    tag: '完结合集',
    badge: '完结',
    title: '新时代科技',
    desc: '高版本轮椅模组整合爽包，开局送 AE 一路爽到创造飞行，已全部完结。',
    image: '/images/collection1.webp',
    url: 'https://space.bilibili.com/25770857/channel/collectiondetail?sid=8816969',
    views: '34.5万',
    tone: 'gold',
    collection: true,
  },
  {
    key: 'col2',
    tag: '完结合集',
    badge: '完结',
    title: '无限遗产',
    desc: '无限遗产 II 私货版，AE 与创造蜜蜂一路爽飞，已全部完结。',
    image: '/images/collection2.webp',
    url: 'https://space.bilibili.com/25770857/channel/collectiondetail?sid=9154355',
    views: '30.6万',
    tone: 'gold',
    collection: true,
  },
]

/*
 * 站长最喜欢的一集：用 B 站官方嵌入式播放器直接在视频区播放。
 * embed 是 B 站官方 iframe 地址（把协议写成 https://，避免本地 http 预览时被混合内容拦截）。
 */
export const featuredVideo = {
  title: '一口气看完格雷空岛爽包系列（蒸汽时代 - 创造箱子）',
  desc: '站长私心最喜欢的一集：一口气看完格雷空岛爽包全流程，从蒸汽时代一路做到创造箱子。',
  url: 'https://www.bilibili.com/video/BV1Z6XZBREcv',
  cover: '/images/featured.jpg',
  embed:
    'https://player.bilibili.com/player.html?isOutside=true&aid=116334121719023&bvid=BV1Z6XZBREcv&cid=37170253622&p=1',
  views: '30.4万',
  duration: '8 小时 39 分',
}

export const platforms = [
  {
    key: 'mcmod',
    name: 'MC百科',
    desc: '国内最全的 Minecraft 模组百科，整合包信息与下载索引。',
    url: 'https://www.mcmod.cn/modpack.html',
    icon: FiBookOpen,
    tone: 'grass',
    badge: '推荐',
  },
  {
    key: 'curseforge',
    name: 'CurseForge',
    desc: '全球最大的模组与整合包平台，作品量最大、更新最勤。',
    url: 'https://www.curseforge.com/minecraft/modpacks',
    icon: FiGlobe,
    tone: 'gold',
    badge: '全球最大',
  },
  {
    key: 'modrinth',
    name: 'Modrinth',
    desc: '新一代开源模组平台，整合包管理简洁高效。',
    url: 'https://modrinth.com/modpacks',
    icon: FiGrid,
    tone: 'diamond',
    badge: '开源',
  },
]

/*
 * 特供启动器：PCL CE 的定制分支，只发给群友和主播使用。
 * 官方分发只有两个通道——GitHub 仓库，以及 QQ 群 / 详情页。
 * 其它渠道流出来的都算泄露，页面上要把这句话说清楚。
 */
export const launcher = {
  name: 'PCL-CE-SKY',
  badge: '特供版',
  tagline: '专供群友与主播的 PCL CE 定制启动器',
  desc:
    '基于 PCL CE 定制的特供版启动器，只在下面两个官方通道分发，供群友和主播使用，不在公开渠道推广。',
  facts: [
    { label: '版本类型', value: 'PCL CE 特供版' },
    { label: '使用对象', value: '群友 · 主播' },
    { label: '分发通道', value: 'GitHub · QQ 群' },
  ],
  notice: '如果你从上述两个通道以外的任何地方拿到了这个启动器，说明已经有人泄露，请勿继续传播。',
  channels: [
    {
      key: 'github',
      index: '01',
      name: 'GitHub 下载',
      tag: '官方通道',
      desc: '前往 GitHub 仓库获取特供版启动器的最新版本与更新记录。',
      url: 'https://github.com/skyernovie/PCL-CE-SKY',
      action: '前往 GitHub',
      icon: FiGithub,
      tone: 'grass',
      variant: 'primary',
    },
    {
      key: 'qq',
      index: '02',
      name: 'QQ 群 / 详情页',
      tag: '官方通道',
      desc: '加入 QQ 群获取安装包，或访问详情页了解这个特供版本的更多信息。',
      url: 'https://bomod.cn/pclsky',
      action: '查看详情',
      icon: FiMessageCircle,
      tone: 'gold',
      variant: 'secondary',
      extra: { label: '加入 QQ 群', url: 'https://qm.qq.com/q/xa0u5yocV4' },
    },
  ],
}

export const communities = [
  {
    key: 'g1',
    name: '催更①群',
    desc: 'Minecraft 模组交流，催更讨论。',
    code: '768587905',
    url: 'http://qm.qq.com/cgi-bin/qm/qr?_wv=1027&k=X1wN9HgYwSiPQoTOfFeQCIsvv1tJP1aR&authKey=Qvpoj8yGRb9KuEdyCHKj7uKe7ZmuQqphmvAoAIrDBGNgAX6BxVGB1wP1%2FGairuyE&noverify=0&group_code=768587905',
    status: '已满员',
    state: 'full',
    action: '已满员',
    icon: 'sign',
  },
  {
    key: 'g2',
    name: '催更②群',
    desc: '粉丝交流②群，更多讨论空间。',
    code: '564472763',
    url: 'http://qm.qq.com/cgi-bin/qm/qr?_wv=1027&k=mDc4o5DA6jJimZ_uR7wrN8VLq5NqClfJ&authKey=%2BV64u1ibJD5Ww%2FeEpxbajM%2FSgMfrmmYYaX9OBtlBanx%2FhaPSSCLsB4c17hEwLWP9&noverify=0&group_code=564472763',
    status: '已满员',
    state: 'full',
    action: '已满员',
    icon: 'sign',
  },
  {
    key: 'g3',
    name: '催更③群',
    desc: '③群已满，欢迎加入④群。',
    code: '694474933',
    url: 'https://qm.qq.com/cgi-bin/qm/qr?_wv=1027&k=o56dxRJfYHO8TN-XI5RdYip0Ofc5tP6x&authKey=hAw3ZnvNAsK51XCYi3ImJdxJtMmqzm2Lel%2BXjXekjlmshwnq8qHmMeAzyfhFUATJ&noverify=0&group_code=694474933',
    status: '已满员',
    state: 'full',
    action: '已满员',
    icon: 'sign',
  },
  {
    key: 'g4',
    name: '催更④群',
    desc: '新群开放中，欢迎加入！',
    code: '1131464513',
    url: 'https://qm.qq.com/q/xa0u5yocV4',
    status: '开放加入',
    state: 'open',
    action: '加入群聊',
    icon: 'sign',
  },
  {
    key: 'channel',
    name: 'QQ频道',
    desc: '获取最新动态、直播通知和独家内容。',
    code: 'pd39356778',
    url: 'https://pd.qq.com/s/pd39356778',
    status: '官方频道',
    state: 'official',
    action: '加入频道',
    icon: 'bed',
  },
]

export const contacts = [
  {
    key: 'bili',
    name: 'B 站私信',
    desc: '商务合作首选',
    url: 'https://space.bilibili.com/25770857',
    icon: SiBilibili,
    tone: 'bili',
  },
  {
    key: 'qq',
    name: 'QQ 群',
    desc: '粉丝交流互动',
    url: 'https://qm.qq.com/q/xa0u5yocV4',
    icon: FiMessageCircle,
    tone: 'diamond',
  },
]

export const externalIcon = FiExternalLink

/* 开源仓库信息：页面上展示仓库入口，并引导 fork / 提 PR / 申请协作权限 */
export const repo = {
  url: 'https://github.com/skyernovie/skyernovie.cn',
  label: 'skyernovie/skyernovie.cn',
  email: 'ZHCOOL520@qq.com',
}

/*
 * 页面推荐：指向独立子域名 gtl.skyernovie.cn 的静态站。
 * 这一页由另一位作者制作，设计语言与本站不同，整页跳转到外站。
 */
export const recommendation = {
  title: 'GTL 增强核心 · 玩家手册',
  desc: '独立于本站的 GTL 增强核心玩家手册：查机器、看多方块结构，了解 AE 自动化工具与私人园区。',
  url: 'https://gtl.skyernovie.cn/',
  icon: FiBookOpen,
}


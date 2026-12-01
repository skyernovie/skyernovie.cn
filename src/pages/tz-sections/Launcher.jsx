import { FiAlertTriangle, FiArrowUpRight } from 'react-icons/fi'
import Button from '../../components/ui/Button'
import PixelIcon from '../../components/ui/PixelIcon'
import SectionHeading from '../../components/ui/SectionHeading'
import { launcher } from '../../data/site'

/* 通道图标的配色：GitHub 走主强调草绿，QQ / 详情页走金色，和平台卡的分层约定一致 */
const TONES = {
  grass: 'border-accent/25 bg-accent/10 text-accent',
  gold: 'border-gold/25 bg-gold/10 text-gold',
}

/*
 * 特供启动器：左侧说明这是只发给群友和主播的定制版，右侧是两个官方下载通道。
 * 页面上必须保留「非官方渠道获取即为泄露」的提示，避免版本被二次分发。
 */
export default function Launcher() {
  return (
    <section id="tz-launcher" className="scroll-mt-24 px-5 py-16 sm:py-20" aria-labelledby="launcher-title">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          align="center"
          icon="craft"
          label="Launcher"
          title={<span id="launcher-title">特供启动器</span>}
          desc="PCL CE 特供版启动器，只通过下面两个官方通道分发。"
        />

        <div className="mt-9 grid items-stretch gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          {/* 左：版本说明 + 泄露提示 */}
          <div className="reveal card card-sheen flex flex-col p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <PixelIcon name="craft" size={20} />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="display-font text-[18px] font-bold text-ink">{launcher.name}</h3>
                  <span className="chip chip-gold">{launcher.badge}</span>
                </div>
                <p className="mt-0.5 text-[12.5px] text-muted">{launcher.tagline}</p>
              </div>
            </div>

            <p className="mt-4 text-[13.5px] leading-relaxed text-muted">{launcher.desc}</p>

            <dl className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {launcher.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-line/10 bg-line/[0.03] px-3.5 py-3 dark:bg-white/[0.03]"
                >
                  <dt className="text-[11px] font-semibold tracking-[0.08em] text-muted">{fact.label}</dt>
                  <dd className="mt-1 text-[13px] font-semibold text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex items-start gap-2.5 rounded-xl border border-redstone/25 bg-redstone/[0.07] p-3.5">
              <FiAlertTriangle
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-redstone"
              />
              <p className="text-[12.5px] leading-relaxed text-ink/80">{launcher.notice}</p>
            </div>
          </div>

          {/* 右：两个官方通道 */}
          <div className="flex flex-col gap-4">
            {launcher.channels.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={item.key}
                  className="reveal card card-hover card-glow flex flex-1 flex-col gap-3 p-5"
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${TONES[item.tone]}`}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[14.5px] font-semibold text-ink">{item.name}</span>
                        <span className="chip chip-accent">{item.tag}</span>
                      </span>
                    </span>
                    <span className="num shrink-0 text-[11px] font-semibold text-muted/70">{item.index}</span>
                  </div>

                  <p className="text-[12.5px] leading-relaxed text-muted">{item.desc}</p>

                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                    <Button href={item.url} variant={item.variant} size="sm" iconRight={FiArrowUpRight}>
                      {item.action}
                    </Button>
                    {item.extra ? (
                      <a
                        href={item.extra.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[12px] font-medium text-muted transition-colors hover:text-accent"
                      >
                        {item.extra.label}
                        <FiArrowUpRight size={11} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

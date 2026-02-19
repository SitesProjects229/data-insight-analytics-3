import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    title: "Аналитика в реальном времени",
    description: "Отслеживайте движения рынка, объёмы торгов и ценовые тренды криптовалют в режиме реального времени.",
    icon: "chart",
    badge: "Live",
  },
  {
    title: "Безопасность средств",
    description: "Многоуровневая защита аккаунта, холодное хранение и двухфакторная аутентификация для ваших активов.",
    icon: "lock",
    badge: "Защита",
  },
  {
    title: "Торговые сигналы",
    description: "Умные алгоритмы анализируют рынок и отправляют точные сигналы на вход и выход из сделок.",
    icon: "signal",
    badge: "ИИ",
  },
  {
    title: "Мгновенные сделки",
    description: "Исполнение ордеров за миллисекунды. Минимальные спреды и комиссии на всех торговых парах.",
    icon: "zap",
    badge: "Скорость",
  },
  {
    title: "Портфельный трекер",
    description: "Полная картина ваших активов: балансы, PnL, история сделок и распределение по монетам.",
    icon: "portfolio",
    badge: "Контроль",
  },
  {
    title: "Обучение трейдингу",
    description: "Видеоуроки, гайды и демо-счёт для новичков. Начните торговать без риска потери средств.",
    icon: "learn",
    badge: "Старт",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-sans">Всё для успешного трейдинга</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Инструменты, которые дают преимущество на крипторынке
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="glow-border hover:shadow-lg transition-all duration-300 slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">
                    {feature.icon === "chart" && "📊"}
                    {feature.icon === "lock" && "🔐"}
                    {feature.icon === "signal" && "📡"}
                    {feature.icon === "zap" && "⚡"}
                    {feature.icon === "portfolio" && "💼"}
                    {feature.icon === "learn" && "🎓"}
                  </span>
                  <Badge variant="secondary" className="bg-accent text-accent-foreground">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-card-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

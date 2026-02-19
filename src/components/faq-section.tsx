import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "Как начать торговать на АФ?",
      answer:
        "Зарегистрируйтесь на платформе, пройдите верификацию, пополните счёт — и можете открывать первые сделки. Весь процесс занимает около 10 минут.",
    },
    {
      question: "Какие комиссии на платформе?",
      answer:
        "Комиссия за спотовую торговлю — от 0.1%, за фьючерсы — от 0.02%. Для активных трейдеров действуют скидки в зависимости от объёма торгов.",
    },
    {
      question: "Безопасно ли хранить средства на АФ?",
      answer:
        "Да. Мы используем холодное хранение для 95% средств, двухфакторную аутентификацию и постоянный мониторинг подозрительной активности.",
    },
    {
      question: "Какие криптовалюты доступны для торговли?",
      answer:
        "Более 200 криптовалют, включая BTC, ETH, SOL, BNB, XRP, DOGE и другие популярные альткоины. Новые монеты добавляются регулярно.",
    },
    {
      question: "Что такое копитрейдинг и как он работает?",
      answer:
        "Копитрейдинг позволяет автоматически повторять сделки успешных трейдеров. Вы выбираете трейдера из рейтинга, задаёте бюджет — система копирует его сделки пропорционально.",
    },
    {
      question: "Как вывести деньги с платформы?",
      answer:
        "Вывод доступен в криптовалюте на любой внешний кошелёк. Обработка заявки — до 30 минут. Лимиты зависят от уровня верификации.",
    },
  ]

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-orbitron">Частые вопросы</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-space-mono">
            Ответы на популярные вопросы о платформе АФ, торговле и безопасности.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-red-500/20 mb-4">
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-red-400 font-orbitron px-6 py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 leading-relaxed px-6 pb-4 font-space-mono">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

import { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

export const metadata: Metadata = {
    title: "Bog'lanish",
    description: "ClassMaster o'quv markazi bilan bog'lanish. Manzil, telefon raqamlar va ijtimoiy tarmoqlar.",
}

export default function ContactPage() {
    return (
        <div className="min-h-screen pt-32 pb-32 px-4">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent">
                        Biz bilan bog'laning
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Savollaringiz bormi? Bizga yozing yoki qo'ng'iroq qiling.
                        Biz har doim yordam berishga tayyormiz.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-white/50">
                            <h3 className="text-2xl font-bold mb-6">Aloqa ma'lumotlari</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Manzil</h4>
                                        <p className="text-gray-600">Qoraqalpog'iston Respublikasi, To'rtko'l tumani, O'zbekiston ko'chasi</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Telefon</h4>
                                        <p className="text-gray-600">+998 33 532 55 00</p>
                                        <p className="text-gray-600">+998 95 899 55 00</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Send className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Telegram</h4>
                                        <p className="text-gray-600">@Classmaster_admin</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Ish vaqti</h4>
                                        <p className="text-gray-600">Dushanba - Shanba: 08:00 - 20:00</p>
                                        <p className="text-gray-600">Yakshanba: Dam olish</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-gray-200 rounded-3xl h-64 w-full flex items-center justify-center text-gray-500">
                            Xarita joylashuvi
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white/80 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl border border-white/50">
                        <h3 className="text-2xl font-bold mb-6">Xabar yuborish</h3>
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-gray-700">Ismingiz</label>
                                <Input id="name" placeholder="Ismingizni kiriting" className="h-12 bg-white/50" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="phone" className="text-sm font-medium text-gray-700">Telefon raqamingiz</label>
                                <Input id="phone" placeholder="+998 90 123 45 67" className="h-12 bg-white/50" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-700">Xabaringiz</label>
                                <Textarea id="message" placeholder="Savolingiz yoki taklifingizni yozing..." className="min-h-[150px] bg-white/50 resize-none" />
                            </div>

                            <Button size="lg" className="w-full h-12 text-lg rounded-xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg shadow-primary/20">
                                Yuborish
                                <Send className="ml-2 w-4 h-4" />
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

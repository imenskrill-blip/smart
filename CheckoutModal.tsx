import { Course } from '../types';
import { X, ShieldCheck } from 'lucide-react';

interface CheckoutModalProps {
  course: Course;
  onClose: () => void;
  lang: 'ar' | 'fr';
}

export default function CheckoutModal({ course, onClose, lang }: CheckoutModalProps) {
  const t = {
    ar: { title: 'تأكيد حجز الكورس والحقيبة', addr: 'عنوان الشحن التفصيلي', card: 'رقم بطاقة الائتمان', pay: 'تأكيد الدفع وطلب الحقيبة التدريبية 💳', success: 'تمت العملية بنجاح!' },
    fr: { title: 'Confirmer la commande', addr: 'Adresse de livraison détaillée', card: 'Numéro de Carte Bancaire', pay: 'Confirmer le Paiement & Kit 💳', success: 'Commande validée avec succès !' }
  }[lang];

  return (
    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[99999] flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md p-6 border shadow-2xl relative space-y-6">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600">
          <X size={20} />
        </button>

        <h3 className="text-xl font-black text-slate-900">{t.title}</h3>
        
        <form onSubmit={(e) => { e.preventDefault(); alert(t.success); onClose(); }} className="space-y-4">
          <input required type="text" className="w-full p-3 border rounded-xl text-sm" placeholder={t.addr} />
          <input required type="text" className="w-full p-3 border rounded-xl text-sm" placeholder={t.card} />
          
          <button type="submit" className="w-full py-4 bg-purple-600 text-white font-black rounded-xl text-sm">
            {t.pay} ({course.price})
          </button>
        </form>
      </div>
    </div>
  );
}
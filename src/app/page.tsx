import { ProductList } from "@/components/catalog/ProductList";
import type { Product } from "@/types/product";

const products: Product[] = [
  {
    id: 1,
    name: "Ноутбук Aurora 14\"",
    description:
      "Лёгкий ультрабук для учёбы и работы: IPS-экран 14\", 16 ГБ ОЗУ, SSD 512 ГБ.",
    category: "Ноутбуки",
    price: 79990,
    iconPath: "/laptop.jfif"
  },
  {
    id: 2,
    name: "Ноутбук Titan Pro 16\"",
    description:
      "Мощный игровой ноутбук с видеокартой RTX, системой охлаждения и подсветкой клавиатуры.",
    category: "Ноутбуки",
    price: 139990,
    iconPath: "/laptop.jfif"
  },
  {
    id: 3,
    name: "Монитор Nebula 27\" 2K",
    description:
      "27-дюймовый IPS-монитор с разрешением 2560×1440 и частотой обновления 144 Гц.",
    category: "Мониторы",
    price: 32990,
    iconPath: "/monitor.jfif",
  },
  {
    id: 4,
    name: "Монитор Studio 24\"",
    description:
      "Компактный монитор для дома и офиса с тонкими рамками и встроенными динамиками.",
    category: "Мониторы",
    price: 19990,
    iconPath: "/monitor.jfif",
  },
  {
    id: 5,
    name: "Клавиатура Mechanical Core",
    description:
      "Полноразмерная механическая клавиатура с переключателями красного типа и подсветкой.",
    category: "Клавиатуры",
    price: 8990,
    iconPath: "/klava.jfif"
  },
  {
    id: 6,
    name: "Клавиатура Mini 60%",
    description:
      "Компактная клавиатура 60% формата, идеальна для небольших столов и переноски.",
    category: "Клавиатуры",
    price: 7490,
    iconPath: "/klava.jfif",
  },
  {
    id: 7,
    name: "Мышь Falcon Wireless",
    description:
      "Беспроводная мышь с регулируемым DPI и временем работы до 60 дней.",
    category: "Мыши и аксессуары",
    price: 3990,
    iconPath: "/mouse.jfif",
  },
  {
    id: 8,
    name: "Мышь Vector Pro",
    description:
      "Игровая мышь с датчиком высокого разрешения и дополнительными боковыми кнопками.",
    category: "Мыши и аксессуары",
    price: 5490,
    iconPath: "/mouse.jfif",
  },
  {
    id: 9,
    name: "Наушники Cloud Studio",
    description:
      "Накладные наушники с мягкими амбушюрами, пассивной шумоизоляцией и чистым звуком.",
    category: "Аудио",
    price: 6490,
    iconPath: "/headphones.jfif",
  },
  {
    id: 10,
    name: "Гарнитура Streamer X",
    description:
      "Игровая гарнитура с микрофоном на гибкой штанге и объёмным звуком.",
    category: "Аудио",
    price: 7990,
    iconPath: "/headphones.jfif",
  },
  {
    id: 11,
    name: "Док-станция Connect Plus",
    description:
      "Универсальный USB‑C хаб: HDMI, USB-A, кардридер и питание до 100 Вт.",
    category: "Аксессуары",
    price: 5990,
    iconPath: "/dok-station.jfif",
  },
  {
    id: 12,
    name: "Внешний SSD FlashRay 1 ТБ",
    description:
      "Высокоскоростной внешний SSD с интерфейсом USB‑C и алюминиевым корпусом.",
    category: "Накопители",
    price: 11990,
    iconPath: "/ssd.jpg"
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white py-12 text-zinc-900">
      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-xl font-bold text-zinc-800 sm:text-2xl">
            Техника для работы и отдыха
          </h1>
        </header>

        <ProductList products={products} />
      </main>
    </div>
  );
}

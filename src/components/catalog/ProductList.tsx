'use client';

import Image from "next/image";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Product } from "@/types/product";

interface ProductListProps {
  products: Product[];
}

export function ProductList({ products }: ProductListProps) {
  return (
    <section
      aria-label="Каталог товаров"
      className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      {products.map((product) => (
        <Card key={product.id} className="border-l-4 border-l-amber-400 bg-amber-50/50">
          <CardHeader>
            <div className="flex items-start gap-3">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-amber-200 bg-amber-100">
                {product.iconPath ? (
                  <Image
                    src={product.iconPath}
                    alt={`${product.name} icon`}
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                ) : (
                  <span className="font-medium text-amber-700">
                    {product.name.charAt(0)}
                  </span>
                )}
              </div>
              <div>
                <CardTitle className="text-zinc-800">{product.name}</CardTitle>
                <p className="mt-0.5 text-xs text-amber-700/80">
                  {product.category}
                </p>
              </div>
            </div>
            {product.badge && (
              <span className="rounded bg-amber-200 px-2 py-0.5 text-xs text-amber-800">
                {product.badge}
              </span>
            )}
          </CardHeader>
          <CardContent>
            <CardDescription className="text-zinc-600">
              {product.description}
            </CardDescription>
          </CardContent>
          <CardFooter>
            <span className="font-semibold text-zinc-800">
              {product.price.toLocaleString("ru-RU", {
                style: "currency",
                currency: "RUB",
                maximumFractionDigits: 0,
              })}
            </span>
            <button
              type="button"
              className="rounded-md bg-amber-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-amber-600"
            >
              В корзину
            </button>
          </CardFooter>
        </Card>
      ))}
    </section>
  );
}


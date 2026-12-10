import React, { useMemo, useState } from 'react';
import { Edit3, FolderTree, Plus, Search, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { KOREAN_BRANDS, PRODUCT_IMAGES } from '../../data/seedData';
import { Product } from '../../types';

const IMAGE_CHOICES = [
  { label: 'Тонер / Бутылка Anua', url: PRODUCT_IMAGES.anuaToner },
  { label: 'Эссенция COSRX', url: PRODUCT_IMAGES.cosrxSnail },
  { label: 'Ампула SKIN1004', url: PRODUCT_IMAGES.skin1004Centella },
  { label: 'Крем Round Lab', url: PRODUCT_IMAGES.roundLabCream },
  { label: 'Сыворотка Mixsoon', url: PRODUCT_IMAGES.mixsoonEssence },
  { label: 'Уход за волосами Kundal', url: PRODUCT_IMAGES.kundalHair },
];

export function CrmProducts() {
  const {
    products,
    categories,
    settings,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    deleteCategory,
  } = useApp();

  const [subTab, setSubTab] = useState<'products' | 'categories' | 'brands'>('products');
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string>('Все');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  const [name, setName] = useState('');
  const [brand, setBrand] = useState('Anua');
  const [category, setCategory] = useState(categories[0]?.name ?? 'Тонеры');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState(1850);
  const [costPrice, setCostPrice] = useState(1100);
  const [volume, setVolume] = useState('100 мл');
  const [stock, setStock] = useState(25);
  const [image, setImage] = useState(PRODUCT_IMAGES.anuaToner);
  const [description, setDescription] = useState('');

  // Category creation state
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = catFilter === 'Все' || p.category === catFilter;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, query, catFilter]);

  const openAdd = () => {
    setEditing(null);
    setName('');
    setBrand('Anua');
    setCategory(categories[0]?.name ?? 'Тонеры');
    setSku(`SB-${Math.floor(100 + Math.random() * 900)}`);
    setPrice(1850);
    setCostPrice(1100);
    setVolume('100 мл');
    setStock(25);
    setImage(PRODUCT_IMAGES.anuaToner);
    setDescription('Оригинальное корейское средство для ежедневного ухода.');
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setName(p.name);
    setBrand(p.brand);
    setCategory(p.category);
    setSku(p.sku);
    setPrice(p.price);
    setCostPrice(p.costPrice);
    setVolume(p.volume);
    setStock(p.stock);
    setImage(p.image);
    setDescription(p.description);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (editing) {
      updateProduct({
        ...editing,
        name: name.trim(),
        brand: brand.trim(),
        category,
        sku: sku.trim(),
        price: Number(price),
        costPrice: Number(costPrice),
        volume: volume.trim(),
        stock: Number(stock),
        image,
        description: description.trim(),
      });
    } else {
      addProduct({
        sku: sku.trim(),
        name: name.trim(),
        brand: brand.trim(),
        category,
        price: Number(price),
        costPrice: Number(costPrice),
        volume: volume.trim(),
        stock: Number(stock),
        minStock: 10,
        image,
        gallery: [image],
        description: description.trim(),
        ingredients: 'Botanical Extracts, Hyaluronic Acid, Panthenol',
        skinType: 'Все типы кожи',
        supplier: 'Seoul Direct Supply',
        isNew: true,
      });
    }
    setModalOpen(false);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    addCategory({
      name: newCatName.trim(),
      description: newCatDesc.trim() || 'Корейский уход',
    });
    setNewCatName('');
    setNewCatDesc('');
  };

  return (
    <div className="space-y-5">
      {/* Sub-tabs: Товары | Категории | Бренды */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-white/90 backdrop-blur-md rounded-xl border border-[#EFE4D6] transition-all duration-200 hover:border-[#D49A3A]/60 hover:shadow-[0_10px_24px_-12px_rgba(201,151,62,0.22)]">
          <button
            type="button"
            onClick={() => setSubTab('products')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'products' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            Товары ({products.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('categories')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'categories' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            <FolderTree className="w-3.5 h-3.5" />
            <span>Категории ({categories.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('brands')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'brands' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            Бренды ({KOREAN_BRANDS.length})
          </button>
        </div>

        {subTab === 'products' && (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#14223D] to-[#233860] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Добавить товар</span>
          </button>
        )}
      </div>

      {subTab === 'products' && (
        <>
          <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-[#EFE4D6] text-sm bg-white focus:outline-none"
            >
              <option value="Все">Все категории ({products.length})</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="w-4 h-4 text-[#6B6670] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Название, бренд или SKU..."
                className="pl-9 pr-3 py-2 rounded-xl border border-[#EFE4D6] text-sm focus:outline-none focus:border-[#D49A3A]"
              />
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFE4D6] bg-[#FDF8F1] text-xs font-semibold text-[#6B6670]">
                    <th className="py-3.5 px-5">Товар</th>
                    <th className="py-3.5 px-4">SKU</th>
                    <th className="py-3.5 px-4">Категория</th>
                    <th className="py-3.5 px-4 text-right">Цена</th>
                    <th className="py-3.5 px-4 text-right">Остаток</th>
                    <th className="py-3.5 px-4 text-right">Продано</th>
                    <th className="py-3.5 px-5 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FAF2E8] text-sm">
                  {filtered.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FDF8F1] transition-colors">
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            referrerPolicy="no-referrer"
                            className="w-11 h-11 rounded-xl object-cover shrink-0 bg-[#FDF8F1]"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#13203A] truncate max-w-[260px]">
                              {p.name}
                            </p>
                            <p className="text-xs text-[#6B6670]">
                              {p.brand} · {p.volume}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-[#6B6670]">{p.sku}</td>
                      <td className="py-3 px-4 text-xs text-[#5E586F]">{p.category}</td>
                      <td className="py-3 px-4 text-right font-bold text-[#13203A] tabular-nums">
                        {p.price.toLocaleString('ru-RU')} {settings.currency}
                      </td>
                      <td className="py-3 px-4 text-right tabular-nums">
                        <span
                          className={`px-2 py-1 rounded-lg text-xs font-semibold ${
                            p.stock === 0
                              ? 'bg-[#FEE2E2] text-[#DC2626]'
                              : p.stock <= p.minStock
                                ? 'bg-[#FEF3C7] text-[#B45309]'
                                : 'bg-[#E8F8F0] text-[#20A464]'
                          }`}
                        >
                          {p.stock} шт.
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right text-xs font-semibold text-[#5E586F] tabular-nums">
                        {p.soldCount}
                      </td>
                      <td className="py-3 px-5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(p)}
                            aria-label="Редактировать"
                            className="p-2 rounded-lg bg-[#FAF2E8] hover:bg-[#F2E4CE] text-[#13203A] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(p.id)}
                            aria-label="Удалить"
                            className="p-2 rounded-lg bg-[#FEE2E2]/70 hover:bg-[#FEE2E2] text-[#DC2626] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {subTab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] divide-y divide-[#FAF2E8] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat.name).length;
              return (
                <div key={cat.id} className="p-4 flex items-center justify-between gap-4 transition-colors hover:bg-[#FDF8F1]/80">
                  <div>
                    <p className="text-sm font-bold text-[#13203A]">
                      {cat.name}{' '}
                      <span className="text-xs font-normal text-[#6B6670] tabular-nums">
                        · {count} товаров
                      </span>
                    </p>
                    <p className="text-xs text-[#6B6670]">{cat.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCategory(cat.id)}
                    aria-label="Удалить категорию"
                    className="p-2 rounded-lg text-[#9C97AD] hover:text-[#DC2626] hover:bg-[#FEE2E2]/60 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleAddCategory}
            className="lg:col-span-4 bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 space-y-4 h-fit transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]"
          >
            <h3 className="text-sm font-bold text-[#13203A]">Новая категория</h3>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                Название *
              </label>
              <input
                type="text"
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="Например: Пилинги"
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                Описание
              </label>
              <input
                type="text"
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder="Короткое описание"
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1B2D4F] text-white text-xs font-semibold cursor-pointer"
            >
              Добавить категорию
            </button>
          </form>
        </div>
      )}

      {subTab === 'brands' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KOREAN_BRANDS.map((b) => {
            const count = products.filter((p) => p.brand === b.name).length;
            return (
              <div
                key={b.name}
                className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 space-y-2 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-[#13203A]">{b.name}</h3>
                  <span className="text-xs font-semibold text-[#C9973E] tabular-nums">
                    {count} SKU
                  </span>
                </div>
                <p className="text-xs text-[#6B6670]">{b.origin}</p>
                <p className="text-xs text-[#4A4358]">{b.specialty}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#13203A]/40 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
          />
          <form
            onSubmit={handleSave}
            className="relative z-10 w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-[#EFE4D6] space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#13203A]">
                {editing ? 'Редактировать товар' : 'Новый товар в каталог'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6670]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">Название *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Бренд</label>
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Категория</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm bg-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                  Цена ({settings.currency})
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Себестоимость</label>
                <input
                  type="number"
                  value={costPrice}
                  onChange={(e) => setCostPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Остаток</label>
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">SKU</label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Объем</label>
                <input
                  type="text"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                Фотография товара
              </label>
              <select
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm bg-white"
              >
                {IMAGE_CHOICES.map((img) => (
                  <option key={img.url} value={img.url}>
                    {img.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">Описание</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#EFE4D6] text-xs font-semibold"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-semibold cursor-pointer"
              >
                {editing ? 'Сохранить изменения' : 'Добавить на витрину'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

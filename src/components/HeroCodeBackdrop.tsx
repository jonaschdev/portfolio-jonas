const CODE_ROWS = [
  'public record SaleItem(Long productId, int qty, BigDecimal unitPrice) {}   SELECT id, name, price, stock_qty FROM products WHERE barcode = ? AND active = true;   ',
  'public BigDecimal calculateTotal(List<SaleItem> items) { return items.stream().map(SaleItem::subtotal).reduce(BigDecimal.ZERO, BigDecimal::add); }   ',
  'INSERT INTO sales (register_id, cashier_id, total_amount, payment_method) VALUES (?, ?, ?, ?);   public Receipt checkout(Cart cart, PaymentMethod method) {}   ',
  'UPDATE products SET stock_qty = stock_qty - ? WHERE id = ? AND stock_qty >= ?;   public class CashRegisterService { private final SaleRepository salesRepo; }   ',
  'SELECT DATE(created_at) AS sale_day, SUM(total_amount) AS revenue FROM sales GROUP BY sale_day ORDER BY sale_day DESC;   public enum PaymentMethod { CASH, CARD, PIX }   ',
  'public ShiftSummary closeRegister(Long registerId, BigDecimal countedCash) { return ledger.reconcile(registerId, countedCash); }   COMMIT TRANSACTION;   ',
  'SELECT p.sku, p.name, SUM(i.qty) AS units_sold FROM sale_items i JOIN products p ON p.id = i.product_id GROUP BY p.sku, p.name ORDER BY units_sold DESC;   ',
  'public Optional<Product> findByBarcode(String barcode) { return productRepo.findActiveByBarcode(barcode); }   BEGIN TRANSACTION;   ',
  'INSERT INTO cash_movements (register_id, type, amount, reason) VALUES (?, \'OPENING\', ?, \'Initial float\');   public boolean hasEnoughStock(Long id, int qty) {}   ',
];

export function HeroCodeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="hero-backdrop-mask pointer-events-none absolute inset-x-0 top-0 bottom-0 overflow-hidden select-none"
    >
      <div className="absolute inset-x-0 top-3 flex flex-col gap-2 font-mono text-[12px] leading-5 whitespace-nowrap text-[var(--accent)] opacity-[0.17] dark:opacity-[0.2] sm:gap-2.5 sm:text-[13px]">
        {CODE_ROWS.map((row, index) => {
          const driftClass =
            index % 2 === 0 ? 'hero-code-drift-left' : 'hero-code-drift-right';

          return (
            <div key={index} className="w-full overflow-hidden">
              <div className={`inline-flex w-max ${driftClass}`}>
                <span>{row}</span>
                <span>{row}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

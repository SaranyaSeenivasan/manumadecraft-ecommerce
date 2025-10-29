import { useRef, useState } from "react";

export default function FilterSidebar({ products = [], onFilter }) {
  const [isOpen, setIsOpen] = useState(false);

  const minPriceRef = useRef(null);
  const maxPriceRef = useRef(null);
  const colorRefs = useRef([]);
  const materialRefs = useRef([]);

  const handleApply = () => {
    const minPrice = parseInt(minPriceRef.current?.value || 100, 10);
    const maxPrice = parseInt(maxPriceRef.current?.value || 5000, 10);
    const selectedColors = colorRefs.current.filter((el) => el?.checked).map((el) => el.value);
    const selectedMaterials = materialRefs.current.filter((el) => el?.checked).map((el) => el.value);

    const filtered = products.filter((product) => {
      const price = product.price; // ✅ already a number
      return (
        price >= minPrice &&
        price <= maxPrice &&
        (selectedColors.length === 0 || selectedColors.includes(product.category)) &&
        (selectedMaterials.length === 0 || selectedMaterials.includes(product.category))
      );
    });

    onFilter(filtered);
    setIsOpen(false);
  };

  const handleReset = () => {
    if (minPriceRef.current) minPriceRef.current.value = 100;
    if (maxPriceRef.current) maxPriceRef.current.value = 5000;
    [...colorRefs.current, ...materialRefs.current].forEach((el) => {
      if (el) el.checked = false;
    });
    onFilter(products);
  };

  const styles = {
    sidebar: {
      position: "fixed",
      top: 0,
      right: 0,
      width: "320px",
      height: "100%",
      backgroundColor: "#fff",
      boxShadow: "-2px 0 10px rgba(0,0,0,0.1)",
      zIndex: 1000,
      padding: "24px",
      overflowY: "auto",
      borderLeft: "1px solid #e5e7eb",
    },
    closeButton: {
      fontSize: "20px",
      color: "#6b7280",
      background: "none",
      border: "none",
      cursor: "pointer",
      position: "absolute",
      top: "16px",
      right: "16px",
    },
    section: { marginBottom: "24px" },
    sectionTitle: { fontSize: "16px", fontWeight: "600", marginBottom: "12px", color: "#111827" },
    label: { display: "block", fontSize: "14px", marginBottom: "8px", color: "#374151" },
    inputNumber: { width: "80px", padding: "6px 8px", border: "1px solid #d1d5db", borderRadius: "4px" },
    priceRange: { display: "flex", alignItems: "center", gap: "8px" },
    buttonGroup: { display: "flex", gap: "12px", marginTop: "20px" },
    resetButton: {
      flex: 1,
      padding: "10px",
      fontSize: "14px",
      borderRadius: "6px",
      fontWeight: "500",
      background: "#fff",
      border: "1px solid #f87171",
      color: "#b91c1c",
      cursor: "pointer",
    },
    applyButton: {
      flex: 1,
      padding: "10px",
      fontSize: "14px",
      borderRadius: "6px",
      fontWeight: "500",
      backgroundColor: "#ef4444",
      color: "#fff",
      border: "none",
      cursor: "pointer",
    },
  };

  return (
    <div>
      <button onClick={() => setIsOpen(true)} className="button-base">
        Filter
      </button>

      {isOpen && (
        <div style={styles.sidebar}>
          <button onClick={() => setIsOpen(false)} style={styles.closeButton}>
            &times;
          </button>

          {/* Price */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Price Range</h3>
            <div style={styles.priceRange}>
              <input type="number" defaultValue="100" ref={minPriceRef} style={styles.inputNumber} />
              <span>-</span>
              <input type="number" defaultValue="5000" ref={maxPriceRef} style={styles.inputNumber} />
            </div>
          </div>

          {/* Color */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Color</h3>
            {["Terracotta", "Green", "Pastel Blue", "Black", "White", "Clay", "Ceramic"].map((color, i) => (
              <label key={i} style={styles.label}>
                <input type="checkbox" value={color} ref={(el) => (colorRefs.current[i] = el)} /> {color}
              </label>
            ))}
          </div>

          {/* Material */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Material</h3>
            {["Clay", "Terracotta", "Porcelain", "Ceramic"].map((mat, i) => (
              <label key={i} style={styles.label}>
                <input type="checkbox" value={mat} ref={(el) => (materialRefs.current[i] = el)} /> {mat}
              </label>
            ))}
          </div>

          {/* Buttons */}
          <div style={styles.buttonGroup}>
            <button onClick={handleReset} style={styles.resetButton}>
              Reset
            </button>
            <button onClick={handleApply} style={styles.applyButton}>
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

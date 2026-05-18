import { useState, useMemo } from "react";

const styles = {
    container: {
        maxWidth: "400px",
        margin: "40px auto",
        padding: "24px",
        backgroundColor: "#1a1a1a",
        color: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        fontFamily: "sans-serif",
    },
    title: {
        textAlign: "center" as const,
        color: "#4db8ff",
        marginBottom: "20px",
    },
    formGroup: {
        marginBottom: "16px",
    },
    label: {
        display: "block",
        marginBottom: "8px",
        fontWeight: "bold" as const,
    },
    input: {
        width: "100%",
        padding: "10px",
        fontSize: "16px",
        backgroundColor: "#333",
        border: "1px solid #555",
        borderRadius: "6px",
        color: "#fff",
        boxSizing: "border-box" as const,
    },
    button: {
        width: "100%",
        padding: "12px",
        fontSize: "16px",
        fontWeight: "bold" as const,
        backgroundColor: "#4db8ff",
        color: "#1a1a1a",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        marginTop: "10px",
    },
    resultContainer: {
        marginTop: "24px",
        paddingTop: "20px",
        borderTop: "1px solid #444",
        textAlign: "center" as const,
    },
    bmiValue: {
        fontSize: "36px",
        color: "#00ffcc",
        margin: "10px 0",
    },
    statusText: {
        fontSize: "20px",
        fontWeight: "bold" as const,
        padding: "6px 12px",
        borderRadius: "4px",
        display: "inline-block",
    },
};

const getBmiStatus = (bmi: number): { label: string; color: string } => {
    if (bmi < 18.5) {
        return { label: "低体重 (痩せ型)", color: "#ffcc00" };
    } else if (bmi < 25) {
        return { label: "普通体重", color: "#00ffcc" };
    } else if (bmi < 30) {
        return { label: "肥満 (1度)", color: "#ff6666" };
    } else if (bmi < 35) {
        return { label: "肥満 (2度)", color: "#ff3333" };
    } else if (bmi < 40) {
        return { label: "肥満 (3度)", color: "#ff0000" };
    } else {
        return { label: "肥満 (4度)", color: "#cc0000" };
    }
};

function App() {
    const [heightInput, setHeightInput] = useState<string>("");
    const [weightInput, setWeightInput] = useState<string>("");
    const [confirmedParams, setConfirmedParams] = useState<{
        height: number;
        weight: number;
    } | null>(null);

    // confirmedParams（ボタンを押して確定した値）が変化した時だけ再計算
    const bmiData = useMemo(() => {
        if (!confirmedParams) return null;

        const { height, weight } = confirmedParams;
        const heightMetres = height / 100; // メートルに変換

        // BMI公式。四捨五入して小数点第一位まで表示
        const bmi =
            Math.round((weight / (heightMetres * heightMetres)) * 10) / 10;

        // 肥満度ステータスの取得
        const status = getBmiStatus(bmi);

        return {
            value: bmi,
            status: status.label,
            color: status.color,
        };
    }, [confirmedParams]);

    const handleCalculate = () => {
        const h = parseFloat(heightInput);
        const w = parseFloat(weightInput);

        if (!h || !w || h <= 0 || w <= 0) {
            alert("身長と体重に正しい数値を入力してください。");
            return;
        }

        // 確定した値をStateに格納。これでuseMemoの再計算がトリガーされる。
        setConfirmedParams({ height: h, weight: w });
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>BMI計算機</h1>

            <div>
                <p style={{ textAlign: "center", color: "#ccc" }}>
                    身長と体重を入力してね
                </p>

                <div style={styles.formGroup}>
                    <label style={styles.label}>身長 (cm)：</label>
                    <input
                        type="number"
                        inputMode="decimal"
                        placeholder="例: 170"
                        value={heightInput}
                        onChange={(e) => setHeightInput(e.target.value)}
                        style={styles.input}
                    />
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.label}>体重 (kg)：</label>
                    <input
                        type="number"
                        inputMode="decimal"
                        placeholder="例: 60"
                        value={weightInput}
                        onChange={(e) => setWeightInput(e.target.value)}
                        style={styles.input}
                    />
                </div>

                <button onClick={handleCalculate} style={styles.button}>
                    判定
                </button>
            </div>

            {/* 【重要】計算結果が存在する場合のみ */}
            {bmiData && (
                <div style={styles.resultContainer}>
                    <p>あなたのBMIは...</p>
                    <h2 style={styles.bmiValue}>{bmiData.value}</h2>
                    <p>肥満度ステータス:</p>
                    <div
                        style={{
                            ...styles.statusText,
                            color: bmiData.color,
                            border: `1px solid ${bmiData.color}`,
                        }}
                    >
                        {bmiData.status}
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;

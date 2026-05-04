const { useEffect, useRef } = React;

function Chart() {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = LightweightCharts.createChart(chartRef.current, {
      width: chartRef.current.clientWidth || 600,
      height: 400,
      layout: {
        background: { color: '#0b0e11' },
        textColor: '#DDD',
      },
      grid: {
        vertLines: { color: '#222' },
        horzLines: { color: '#222' },
      },
    });

    const candleSeries = chart.addCandlestickSeries();

    candleSeries.setData([
      { time: '2024-01-01', open: 100, high: 110, low: 90, close: 105 },
      { time: '2024-01-02', open: 105, high: 120, low: 100, close: 115 },
      { time: '2024-01-03', open: 115, high: 130, low: 110, close: 125 },
      { time: '2024-01-04', open: 125, high: 140, low: 120, close: 135 },
    ]);

    // Ajuste responsivo
    window.addEventListener("resize", () => {
      chart.applyOptions({
        width: chartRef.current.clientWidth
      });
    });

  }, []);

  return <div ref={chartRef}></div>;
}

function OrderBook() {
  const buys = Array.from({ length: 12 }, () => ({
    price: (Math.random() * 100).toFixed(2),
    amount: (Math.random() * 5).toFixed(3),
  }));

  const sells = Array.from({ length: 12 }, () => ({
    price: (Math.random() * 100 + 100).toFixed(2),
    amount: (Math.random() * 5).toFixed(3),
  }));

  return (
    <div className="orderbook">

      <div className="section">
        <h3>SELL</h3>
        {sells.map((o, i) => (
          <div className="row sell" key={i}>
            <span>{o.price}</span>
            <span>{o.amount}</span>
          </div>
        ))}
      </div>

      <div className="section">
        <h3>BUY</h3>
        {buys.map((o, i) => (
          <div className="row buy" key={i}>
            <span>{o.price}</span>
            <span>{o.amount}</span>
          </div>
        ))}
      </div>

    </div>
  );
}

function App() {
  return (
    <div className="container">
      <div className="chart">
        <Chart />
      </div>
      <OrderBook />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
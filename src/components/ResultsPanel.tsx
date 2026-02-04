import { SimpleInterestResult } from '../logic/simpleInterestCalculations';

interface ResultsPanelProps { result: SimpleInterestResult; }

const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Simple Interest Earned</h2>
            <div className="hero-number">{fmt(result.interestLow)} – {fmt(result.interestHigh)}</div>
            <div className="hero-label">Interest earned over the full term</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{fmt(result.totalValueLow)}</div>
                    <div className="stat-label">Total Value (Low)</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{fmt(result.totalValueHigh)}</div>
                    <div className="stat-label">Total Value (High)</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{fmt(result.totalValueHigh - result.totalValueLow)}</div>
                    <div className="stat-label">Range Spread</div>
                </div>
            </div>
        </div>
    );
}

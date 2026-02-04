import { SimpleInterestResult } from '../logic/simpleInterestCalculations';

interface BreakdownTableProps { result: SimpleInterestResult; }

const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function BreakdownTable({ result }: BreakdownTableProps) {
    return (
        <div className="card">
            <h3 style={{ margin: '0 0 1rem' }}>Year-by-Year Breakdown</h3>
            <table>
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Interest (Low–High)</th>
                        <th>Balance (Low–High)</th>
                    </tr>
                </thead>
                <tbody>
                    {result.yearlyBreakdown.map(row => (
                        <tr key={row.year}>
                            <td>{row.year}</td>
                            <td>{fmt(row.interestLow)} – {fmt(row.interestHigh)}</td>
                            <td>{fmt(row.balanceLow)} – {fmt(row.balanceHigh)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

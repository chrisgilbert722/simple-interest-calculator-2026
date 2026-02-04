import { SimpleInterestInput } from '../logic/simpleInterestCalculations';

interface InputCardProps {
    inputs: SimpleInterestInput;
    setInputs: React.Dispatch<React.SetStateAction<SimpleInterestInput>>;
}

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group">
                    <label>Principal Amount ($)</label>
                    <input type="number" min="0" step="1000" value={inputs.principal} onChange={e => setInputs(prev => ({ ...prev, principal: Number(e.target.value) }))} />
                </div>
                <div className="input-group">
                    <label>Interest Rate Tier</label>
                    <select value={inputs.rateTier} onChange={e => setInputs(prev => ({ ...prev, rateTier: e.target.value }))}>
                        <option value="high-yield-savings">High-Yield Savings (3.5% – 5.0%)</option>
                        <option value="cd-short">Short-Term CD (4.0% – 5.5%)</option>
                        <option value="cd-long">Long-Term CD (4.5% – 6.0%)</option>
                        <option value="treasury-bill">Treasury Bill (4.0% – 5.5%)</option>
                        <option value="corporate-bond">Corporate Bond (5.0% – 7.0%)</option>
                        <option value="personal-loan">Personal Loan (8.0% – 14.0%)</option>
                        <option value="auto-loan">Auto Loan (5.0% – 9.0%)</option>
                        <option value="custom-low">Custom Low (2.0% – 4.0%)</option>
                        <option value="custom-moderate">Custom Moderate (5.0% – 8.0%)</option>
                        <option value="custom-high">Custom High (10.0% – 18.0%)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label>Time Period (Years)</label>
                    <input type="number" min="1" max="30" step="1" value={inputs.years} onChange={e => setInputs(prev => ({ ...prev, years: Number(e.target.value) }))} />
                </div>
            </div>
        </div>
    );
}

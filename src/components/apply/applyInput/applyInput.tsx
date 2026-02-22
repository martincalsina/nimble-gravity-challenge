import { ChangeEvent, FocusEvent } from "react";

type Props = {
    label: string;
    type: string;
    name: string;
    value: string;
    placeholder: string;
    handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
    handleFocus: (e: FocusEvent<HTMLInputElement>) => void;
    error: string | undefined;
}

export default function ApplyInput({label, type, name, value, placeholder, handleChange, handleFocus, error}: Props) {
    
    return (
        <div className="input-group mb-3">
            <span className="input-group-text">{label}</span>
            <input
                onChange={handleChange}
                onFocus={handleFocus}
                value={value}
                type={type} className={`form-control ${error ? 'is-invalid' : ''}`}
                name={name} placeholder={placeholder} required />
            {
                error && <div className="invalid-feedback">{error}</div>
            }
        </div>
    )

}
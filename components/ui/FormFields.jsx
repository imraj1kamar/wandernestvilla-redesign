"use client";

import { useRef } from "react";
import { ChevronDown, Mail, Hash, Upload, X, FileText } from "lucide-react";
import Button, { IconButton } from "@/components/ui/Button";

const BASE_WRAPPER =
  "flex items-center bg-white rounded-lg border border-sand transition-colors duration-200 focus-within:border-charcoal overflow-hidden";

const LABEL_CLASS =
  "block text-xs font-semibold uppercase tracking-wider text-olive mb-1.5";

const ERROR_CLASS = "text-xs text-forest-dark mt-1";

function BaseInput({
  type,
  label,
  icon: Icon,
  suffix,
  error,
  variant = "default",
  className = "",
  inputClassName = "",
  ...props
}) {
  if (variant === "clean") {
    const cleanInput = (
      <input
        type={type}
        suppressHydrationWarning
        {...props}
        className={`w-full text-charcoal placeholder:text-olive bg-transparent focus:outline-none disabled:opacity-50 ${
          inputClassName || "text-sm leading-[1.4] font-normal"
        } ${!label && !error ? className : ""}`.trim()}
      />
    );

    if (!label && !error) return cleanInput;

    return (
      <div className={className}>
        {label && (
          <label htmlFor={props.id} className={LABEL_CLASS}>
            {label}
          </label>
        )}
        {cleanInput}
        {error && <p className={ERROR_CLASS}>{error}</p>}
      </div>
    );
  }

  return (
    <div className={className}>
      {label && (
        <label htmlFor={props.id} className={LABEL_CLASS}>
          {label}
        </label>
      )}
      <div className={`${BASE_WRAPPER} px-3.5`}>
        {Icon && <Icon className="w-4 h-4 text-olive/75 shrink-0 mr-2.5" />}
        <input
          type={type}
          suppressHydrationWarning
          {...props}
          className={`w-full text-charcoal placeholder:text-olive bg-transparent focus:outline-none disabled:opacity-50 ${
            inputClassName || "py-2.5 text-sm leading-[1.4] font-normal"
          }`.trim()}
        />
        {suffix && (
          <span className="text-xs font-medium text-olive ml-2 shrink-0">
            {suffix}
          </span>
        )}
      </div>
      {error && <p className={ERROR_CLASS}>{error}</p>}
    </div>
  );
}

/* 1. Standard Text Input */
export function TextInput(props) {
  return <BaseInput type="text" {...props} />;
}

/* 2. Email Input */
export function EmailInput({ icon = Mail, variant = "default", ...props }) {
  return (
    <BaseInput
      type="email"
      icon={variant === "clean" ? undefined : icon}
      variant={variant}
      {...props}
    />
  );
}

/* 3. Number Input (Guests, Rooms, Nights) */
export function NumberInput({ icon = Hash, ...props }) {
  return <BaseInput type="number" icon={icon} {...props} />;
}

/* 4. Phone Input with Country Code Dropdown (+91) */
export function PhoneInput({
  label,
  countryCode = "+91",
  onCountryCodeChange,
  countryCodes = ["+91", "+971", "+44", "+1"],
  icon: Icon,
  error,
  className = "",
  inputClassName = "",
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={props.id} className={LABEL_CLASS}>
          {label}
        </label>
      )}
      <div className={BASE_WRAPPER}>
        <select
          aria-label="Country code"
          suppressHydrationWarning
          value={countryCode}
          onChange={(e) => onCountryCodeChange?.(e.target.value)}
          className="pl-3.5 pr-2 py-3 bg-sand/45 border-r border-sand text-sm font-semibold text-charcoal focus:outline-none cursor-pointer"
        >
          {countryCodes.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>

        <div className="flex items-center px-3.5 w-full">
          {Icon && <Icon className="w-4 h-4 text-olive/75 shrink-0 mr-2" />}
          <input
            type="tel"
            suppressHydrationWarning
            {...props}
            className={`w-full text-charcoal placeholder:text-olive/60 bg-transparent focus:outline-none disabled:opacity-50 ${
              inputClassName || "py-3 text-sm font-medium"
            }`.trim()}
          />
        </div>
      </div>
      {error && <p className={ERROR_CLASS}>{error}</p>}
    </div>
  );
}

/* 5. Single Select Dropdown */
export function SelectInput({
  label,
  options = [],
  placeholder,
  icon: Icon,
  error,
  variant = "default",
  className = "",
  selectClassName = "",
  ...props
}) {
  const renderedOptions = (
    <>
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((opt) => {
        const val = typeof opt === "object" ? opt.value : opt;
        const lbl = typeof opt === "object" ? opt.label : opt;
        return (
          <option key={`${val}-${lbl}`} value={val}>
            {lbl}
          </option>
        );
      })}
    </>
  );

  if (variant === "clean") {
    return (
      <div className={`flex items-center gap-3 ${className}`.trim()}>
        {Icon && <Icon className="w-4 h-4 text-olive shrink-0" />}
        <select
          suppressHydrationWarning
          {...props}
          className={`input-clean cursor-pointer ${selectClassName}`.trim()}
        >
          {renderedOptions}
        </select>
      </div>
    );
  }

  return (
    <div className={className}>
      {label && (
        <label htmlFor={props.id} className={LABEL_CLASS}>
          {label}
        </label>
      )}
      <div className={`${BASE_WRAPPER} relative px-3.5`}>
        {Icon && <Icon className="w-4 h-4 text-olive/75 shrink-0 mr-2.5" />}
        <select
          suppressHydrationWarning
          {...props}
          className={`w-full py-3 pr-7 text-sm font-medium text-charcoal bg-transparent appearance-none focus:outline-none cursor-pointer ${selectClassName}`.trim()}
        >
          {renderedOptions}
        </select>
        <ChevronDown className="w-4 h-4 text-olive pointer-events-none absolute right-3.5" />
      </div>
      {error && <p className={ERROR_CLASS}>{error}</p>}
    </div>
  );
}

/* 6. Multi-Selection Chip / Pill Selector */
export function MultiSelectInput({
  label,
  options = [],
  selected = [],
  onChange,
  error,
  className = "",
}) {
  const toggleOption = (val) => {
    if (!onChange) return;
    if (selected.includes(val)) {
      onChange(selected.filter((item) => item !== val));
    } else {
      onChange([...selected, val]);
    }
  };

  return (
    <div className={className}>
      {label && <label className={LABEL_CLASS}>{label}</label>}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const val = typeof opt === "object" ? opt.value : opt;
          const lbl = typeof opt === "object" ? opt.label : opt;
          const isActive = selected.includes(val);

          return (
            <Button
              key={val}
              variant={isActive ? "pill-active" : "pill"}
              onClick={() => toggleOption(val)}
            >
              {lbl}
            </Button>
          );
        })}
      </div>
      {error && <p className={ERROR_CLASS}>{error}</p>}
    </div>
  );
}

/* 7. Radio Selection Group (Single Choice) */
export function RadioGroupInput({
  label,
  name,
  options = [],
  value,
  onChange,
  direction = "vertical", // "vertical" | "horizontal"
  error,
  className = "",
}) {
  return (
    <div className={className}>
      {label && <label className={LABEL_CLASS}>{label}</label>}
      <div
        className={
          direction === "horizontal"
            ? "flex flex-wrap items-center gap-4"
            : "space-y-2.5"
        }
      >
        {options.map((opt) => {
          const val = typeof opt === "object" ? opt.value : opt;
          const lbl = typeof opt === "object" ? opt.label : opt;
          const checked = value === val;

          return (
            <label
              key={val}
              className="inline-flex items-center gap-2.5 cursor-pointer select-none group"
            >
              <input
                type="radio"
                name={name}
                value={val}
                checked={checked}
                suppressHydrationWarning
                onChange={() => onChange?.(val)}
                className="w-4 h-4 accent-forest cursor-pointer"
              />
              <span className="text-sm text-charcoal/90 group-hover:text-forest transition-colors">
                {lbl}
              </span>
            </label>
          );
        })}
      </div>
      {error && <p className={ERROR_CLASS}>{error}</p>}
    </div>
  );
}

/* 8. Toggle Switch (Instant Book, Pet Friendly, Map View) */
export function SwitchInput({
  label,
  description,
  checked = false,
  onChange,
  className = "",
}) {
  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div>
        {label && (
          <span className="block text-sm font-semibold text-charcoal">
            {label}
          </span>
        )}
        {description && (
          <span className="block text-xs text-olive mt-0.5">{description}</span>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        suppressHydrationWarning
        onClick={() => onChange?.(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer ${
          checked ? "bg-forest" : "bg-sand border border-olive/30"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform duration-200 ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

/* 9. Brand Crimson Checkbox */
export function CheckboxInput({
  label,
  checked = false,
  onChange,
  count,
  className = "",
}) {
  return (
    <label
      className={`flex items-center justify-between gap-2.5 cursor-pointer select-none group ${className}`}
    >
      <span className="flex items-center gap-2.5">
        <input
          type="checkbox"
          checked={checked}
          suppressHydrationWarning
          onChange={onChange}
          className="checkbox-forest"
        />
        <span className="text-sm text-charcoal/90 group-hover:text-forest transition-colors">
          {label}
        </span>
      </span>
      {count !== undefined && (
        <span className="text-xs text-olive">({count})</span>
      )}
    </label>
  );
}

/* 10. File / Image Upload Dropzone */
export function FileUploadInput({
  label,
  accept = "image/*,.pdf",
  multiple = false,
  files = [],
  onFilesChange,
  helperText = "PNG, JPG, or PDF up to 10MB",
  error,
  className = "",
}) {
  const inputRef = useRef(null);

  const handleSelect = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (!selectedFiles.length) return;
    onFilesChange?.(multiple ? [...files, ...selectedFiles] : selectedFiles);
    e.target.value = "";
  };

  const removeFile = (index) => {
    onFilesChange?.(files.filter((_, i) => i !== index));
  };

  return (
    <div className={className}>
      {label && <label className={LABEL_CLASS}>{label}</label>}

      <div
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-sand hover:border-forest bg-white/80 hover:bg-white rounded-2xl p-5 text-center transition-colors cursor-pointer"
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleSelect}
          className="hidden"
        />
        <div className="w-10 h-10 rounded-full bg-sand/70 text-charcoal flex items-center justify-center mx-auto mb-2">
          <Upload className="w-5 h-5" />
        </div>
        <p className="text-sm font-medium text-charcoal">
          Click to upload {multiple ? "files" : "a file"}
        </p>
        <p className="text-xs text-olive mt-0.5">{helperText}</p>
      </div>

      {/* Selected Files Preview List */}
      {files.length > 0 && (
        <ul className="mt-2.5 space-y-1.5">
          {files.map((file, idx) => (
            <li
              key={`${file.name}-${idx}`}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-sand text-xs text-charcoal"
            >
              <span className="flex items-center gap-2 truncate">
                <FileText className="w-4 h-4 text-charcoal shrink-0" />
                <span className="truncate font-medium">{file.name}</span>
              </span>
              <IconButton
                onClick={() => removeFile(idx)}
                aria-label="Remove file"
                variant="subtle"
                size=""
                className="p-1"
              >
                <X className="w-3.5 h-3.5" />
              </IconButton>
            </li>
          ))}
        </ul>
      )}

      {error && <p className={ERROR_CLASS}>{error}</p>}
    </div>
  );
}

/* 11. Multi-line Textarea */
export function TextareaInput({
  label,
  rows = 3,
  error,
  className = "",
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={props.id} className={LABEL_CLASS}>
          {label}
        </label>
      )}
      <div className="bg-white rounded-lg border border-sand transition-colors duration-200 focus-within:border-charcoal p-3.5">
        <textarea
          rows={rows}
          suppressHydrationWarning
          {...props}
          className="w-full text-sm leading-[1.4] font-normal text-charcoal placeholder:text-olive bg-transparent focus:outline-none resize-none"
        />
      </div>
      {error && <p className={ERROR_CLASS}>{error}</p>}
    </div>
  );
}

/* 12. Date Picker Input */
export function DateInput({
  label,
  error,
  className = "",
  inputClassName = "",
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={props.id} className={LABEL_CLASS}>
          {label}
        </label>
      )}
      <div className={`${BASE_WRAPPER} px-3`}>
        <input
          type="date"
          suppressHydrationWarning
          {...props}
          className={`w-full font-medium text-charcoal bg-transparent focus:outline-none cursor-pointer ${
            inputClassName || "py-2.5 text-xs sm:text-sm"
          }`.trim()}
        />
      </div>
      {error && <p className={ERROR_CLASS}>{error}</p>}
    </div>
  );
}

/* 13. Price Range Slider */
export function RangeSliderInput({
  label,
  min = 10000,
  max = 50000,
  step = 1000,
  value,
  onChange,
  minLabel = "₹10k",
  maxLabel = "₹50k+ /night",
  formatValue,
  className = "",
}) {
  return (
    <div className={className}>
      {(label || formatValue) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm font-semibold text-charcoal">{label}</span>
          )}
          {formatValue && (
            <span className="text-xs font-semibold text-forest">
              {formatValue(value)}
            </span>
          )}
        </div>
      )}

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        suppressHydrationWarning
        onChange={onChange}
        className="w-full range-forest"
      />

      <div className="flex items-center justify-between text-xs text-olive mt-1">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

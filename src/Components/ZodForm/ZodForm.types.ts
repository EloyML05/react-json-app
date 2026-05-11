import { z } from "zod";

export type AnyZodObject = z.ZodObject<z.ZodRawShape>;

export type FieldInputType =
  | "text"
  | "number"
  | "email"
  | "password"
  | "checkbox"
  | "url"
  | "date"
  | "datetime-local"
  | "textarea"
  | "select";

export type ZodCheck = {
  _zod?: {
    def?: {
      check?: string;
      minimum?: number;
      maximum?: number;
      value?: number;
    };
  };
  def?: { format?: string };
};

export interface StringConstraints {
  minLength?: number;
  maxLength?: number;
}

export interface NumberConstraints {
  min?: number;
  max?: number;
}

// Base — aplica a todos
export interface BaseFieldConfig {
  type?: FieldInputType;
  label?: string;
  disabled?: boolean;
  showLabel?: boolean;
  showError?: boolean;
  assistText?: string;
  showAssistText?: boolean;
  hover?: string;
  errorMSG?: string;
  onChange?: Function;
  value?: any;
}

// text | email | password | url
export interface TextFieldConfig extends BaseFieldConfig {
  placeholder?: string;
  showPlaceholder?: boolean;
  showIcon?: boolean;
  iconName?: string;
  readOnlyInput?: boolean;
}

export interface TextareaFieldConfig extends BaseFieldConfig {
  placeholder?: string;
  showPlaceholder?: boolean;
  rows?: number;
  readOnlyInput?: boolean;
}

export interface NumberFieldConfig extends BaseFieldConfig {
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  showIcon?: boolean;
  iconName?: string;
}

export interface SelectFieldConfig extends BaseFieldConfig {
  searchable?: boolean;
  isCombo?: boolean;
  comboLabel?: string;
  size?: number;
  mode?: string;
}

export interface DateFieldConfig extends BaseFieldConfig {
  blockedYears?: number[];
  blockedMonths?: number[];
  blockedDates?: number[];
  scheduleDates?: string[];
  locale?: string;
  showActionButtons?: boolean;
  showclearButton?: boolean;
  showWeeK?: boolean;
  readOnlyInput?: boolean;
}

export type FieldOverride =
  | TextFieldConfig
  | TextareaFieldConfig
  | NumberFieldConfig
  | SelectFieldConfig
  | DateFieldConfig
  | BaseFieldConfig;

export type FormLayout = "1col" | "2col" | (string & {});

export interface ZodFormProps<T extends AnyZodObject> {
  schema: T;
  onSubmit: (data: z.infer<T>) => void;
  submitLabel?: string;
  defaultValues?: Partial<z.infer<T>>;
  layout?: FormLayout;
  fieldOverrides?: Partial<Record<keyof z.infer<T> & string, FieldOverride>>;
  typeConfig?: {
    text?: TextFieldConfig;
    email?: TextFieldConfig;
    password?: TextFieldConfig;
    url?: TextFieldConfig;
    textarea?: TextareaFieldConfig;
    number?: NumberFieldConfig;
    select?: SelectFieldConfig;
    date?: DateFieldConfig;
    "datetime-local"?: DateFieldConfig;
    checkbox?: BaseFieldConfig;
  };
}

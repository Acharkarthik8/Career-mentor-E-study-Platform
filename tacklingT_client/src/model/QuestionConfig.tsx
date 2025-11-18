export interface QuestionConfig {
  // For table_input type
  tableColumns?: string[];
  tableRows?: number;
  
  // For textarea type
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
  
  // For checkbox/radio
  hasOtherOption?: boolean;
  allowMultiple?: boolean; // for checkbox
}
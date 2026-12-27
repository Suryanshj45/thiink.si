export type InlineToken = {
  type: "text" | "code" | "math" | "display" | "link" | "image";
  value: string;
  source?: string;
  href?: string;
};

export declare function parseInline(text: string): InlineToken[];
export declare function isDisplayMath(text: string): boolean;

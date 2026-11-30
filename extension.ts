import { JSONType, KeywordDefinition } from "somod";

const commonKeywords: KeywordDefinition[] = [
  {
    keyword: "SOMOD::ArraySlice",
    getValidator: async () => (keyword, node, value) => {
      const errors: Error[] = [];
      if (Object.keys(node.properties).length > 1) {
        errors.push(
          new Error(
            `Object with ${keyword} must not have additional properties`
          )
        );
      }
      if (!Array.isArray(value)) {
        errors.push(new Error(`${keyword} value must be array`));
      } else if (value.length < 2 || value.length > 3) {
        errors.push(
          new Error(
            `${keyword} value must be array matching [InputArray, StartIndex, [EndIndex]]`
          )
        );
      }

      return errors;
    },
    getProcessor: async () => (keyword, node, value) => {
      const _value = value as [unknown[], number, number?];
      return {
        type: "object",
        value: _value[0].slice(_value[1], _value[2] ?? undefined) as JSONType
      };
    }
  },
  {
    keyword: "SOMOD::ArrayToSpliced",
    getValidator: async () => (keyword, node, value) => {
      const errors: Error[] = [];
      if (Object.keys(node.properties).length > 1) {
        errors.push(
          new Error(
            `Object with ${keyword} must not have additional properties`
          )
        );
      }
      if (!Array.isArray(value)) {
        errors.push(new Error(`${keyword} value must be array`));
      } else if (value.length < 3) {
        errors.push(
          new Error(
            `${keyword} value must be array matching [InputArray, StartIndex, DeleteCount, [...Items]]`
          )
        );
      }

      return errors;
    },
    getProcessor: async () => (keyword, node, value) => {
      const _value = value as [unknown[], number, number, ...unknown[]];
      return {
        type: "object",
        value: _value[0].toSpliced(
          _value[1],
          _value[2] ?? 0,
          ..._value.slice(3)
        ) as JSONType
      };
    }
  }
];

export const serverlessTemplateKeywords: KeywordDefinition[] = [
  ...commonKeywords
];

export const uiConfigKeywords: KeywordDefinition[] = [...commonKeywords];

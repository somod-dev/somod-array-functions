# SOMOD Array Functions

---

[SOMOD](https://somod.dev) Extension to provide Array Functions in temnplate

## Install

Install as an npm package in somod modules

```bash
npm install somod-array-functions
```

## Usage

refer https://docs.somod.dev/reference/main-concepts/yaml-processing to know more on using Keywords in SOMOD template.yaml files

This extension provides following keywords for serverless template

### SOMOD::ArraySlice

```YAML
  SOMOD::ArraySplice:
    - ["Tom","Dick", "Harry"]
    - 0
    - 2
```

Result

```YAML
["Tom", "Dick"]
```

### SOMOD::ArrayToSpliced

```YAML
  SOMOD::ArrayToSpliced:
    - ["Tom","Dick", "Harry"]
    - 1
    - 1
    - "Hello"
```

Result

```YAML
["Tom", "Hello", "Harry"]
```

## Issues

The project issues, features, and milestones are maintained in this GitHub repo.

Create issues or feature requests at https://github.com/somod-dev/somod-array-functions/issues

## Contributions

Please read our [CONTRIBUTING](https://github.com/somod-dev/somod/blob/main/CONTRIBUTING.md) guide before contributing to this project.

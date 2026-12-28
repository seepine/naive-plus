# naive-plus

## 0.1.0-beta.32

### Patch Changes

- [#53](https://github.com/seepine/naive-plus/pull/53) [`931aeb1`](https://github.com/seepine/naive-plus/commit/931aeb1d5ea0f07367db3483eb2181711e01828f) Thanks [@seepine](https://github.com/seepine)! - fix(np-form): update data in place in setData to keep the model reference stable

- [#53](https://github.com/seepine/naive-plus/pull/53) [`44e9fcd`](https://github.com/seepine/naive-plus/commit/44e9fcd84f17e1c2377a0fd869ac55377abf9f42) Thanks [@seepine](https://github.com/seepine)! - fix(np-form): treat undefined and null consistently as cleared for built-in fields

## 0.1.0-beta.31

### Minor Changes

- [#51](https://github.com/seepine/naive-plus/pull/51) [`e258f0c`](https://github.com/seepine/naive-plus/commit/e258f0c64ad5de9de9060ef4787715b289adeb8f) Thanks [@seepine](https://github.com/seepine)! - feat(np-form): return result objects from validate, submit and validateFields

## 0.1.0-beta.30

### Minor Changes

- [#49](https://github.com/seepine/naive-plus/pull/49) [`0371f0c`](https://github.com/seepine/naive-plus/commit/0371f0c4663783aaacd2517705c75161efd4164d) Thanks [@seepine](https://github.com/seepine)! - feat(np-form): add feedback func and form context

## 0.1.0-beta.29

### Patch Changes

- [#47](https://github.com/seepine/naive-plus/pull/47) [`1050856`](https://github.com/seepine/naive-plus/commit/1050856f63a11195357a2a47d8cdb3b35f771d8a) Thanks [@seepine](https://github.com/seepine)! - style(np-checkbox): remove hardcoded min-height inline style

## 0.1.0-beta.28

### Minor Changes

- [#45](https://github.com/seepine/naive-plus/pull/45) [`a3b2387`](https://github.com/seepine/naive-plus/commit/a3b2387c09395499379c83dfcc5bf5699f466fc7) Thanks [@seepine](https://github.com/seepine)! - feat(np-button): add top-level size prop, props.size no longer takes effect

### Patch Changes

- [#45](https://github.com/seepine/naive-plus/pull/45) [`01c1e0d`](https://github.com/seepine/naive-plus/commit/01c1e0dccc613e3f397f0b2253f40751f79f082b) Thanks [@seepine](https://github.com/seepine)! - fix(np-button): skip default secondary when text, dashed, ghost, tertiary or quaternary is used

## 0.1.0-beta.27

### Minor Changes

- [#43](https://github.com/seepine/naive-plus/pull/43) [`56e79e4`](https://github.com/seepine/naive-plus/commit/56e79e4d41de8e53b4ade0bf0f1a7143f0f31dc3) Thanks [@seepine](https://github.com/seepine)! - feat(np-config-provider): support custom locale messages

- [#43](https://github.com/seepine/naive-plus/pull/43) [`62ee76f`](https://github.com/seepine/naive-plus/commit/62ee76fcde73fa3449560dee5081aaaed1c38cce) Thanks [@seepine](https://github.com/seepine)! - feat(np-table): default operation column title from locale

## 0.1.0-beta.26

### Minor Changes

- [#42](https://github.com/seepine/naive-plus/pull/42) [`b66a08a`](https://github.com/seepine/naive-plus/commit/b66a08a6abf7c67f3123eea58861aab91dfe54f8) Thanks [@ayakabot](https://github.com/ayakabot)! - feat(np-table): type column render row with the table generic

  TableColumn render receives the table generic T as rowData and returns VNodeChild; NpTableColumnConfigProps accepts the same generic.

- [#40](https://github.com/seepine/naive-plus/pull/40) [`673e62b`](https://github.com/seepine/naive-plus/commit/673e62bd983a1779a1569bb96fa751d12da8b33f) Thanks [@ayakabot](https://github.com/ayakabot)! - feat(np-table): support NTableColumn props in NpTableOperationConfigProps

## 0.1.0-beta.25

### Minor Changes

- [`aaf1e60`](https://github.com/seepine/naive-plus/commit/aaf1e60be852196cb59bb30f7afd491bf6673806) Thanks [@seepine](https://github.com/seepine)! - feat(np-form): add grid layout support

- [`efae8b0`](https://github.com/seepine/naive-plus/commit/efae8b05da762294d7039658987cc9c72e1adfec) Thanks [@seepine](https://github.com/seepine)! - feat(config-provider): add NpConfigProvider for global component defaults and locale support

### Patch Changes

- [`3e3e5f1`](https://github.com/seepine/naive-plus/commit/3e3e5f198af7bc73b6250f0235c388a42e51486f) Thanks [@seepine](https://github.com/seepine)! - fix(np-table): hide empty state until first fetch settles to avoid flash

## 0.1.0-beta.24

### Patch Changes

- [`a157044`](https://github.com/seepine/naive-plus/commit/a157044f35bb855edabe17ccec79280848ca56c9) Thanks [@seepine](https://github.com/seepine)! - fix(np-radio): fix layout offset caused by container min-height

## 0.1.0-beta.23

### Minor Changes

- [`cabf664`](https://github.com/seepine/naive-plus/commit/cabf664d38c203a8aa17eeea7dc409fc16edc426) Thanks [@seepine](https://github.com/seepine)! - fix(np-cell-group,np-filter): support boolean keys and values

## 0.1.0-beta.22

### Minor Changes

- [`031d840`](https://github.com/seepine/naive-plus/commit/031d84003f31d359fb67e38e8f22cce833aa5ef7) Thanks [@seepine](https://github.com/seepine)! - fix(np-table): delay loading display to avoid flicker on fast requests

### Patch Changes

- [`4a31e2d`](https://github.com/seepine/naive-plus/commit/4a31e2deb59089a9b1944696a82293e42eddaffc) Thanks [@seepine](https://github.com/seepine)! - fix(np-table): adjust filter badge dot offset

## 0.1.0-beta.21

### Minor Changes

- [`c6ae693`](https://github.com/seepine/naive-plus/commit/c6ae6930158eacc1b2fe500cf006fd0330ebd3ca) Thanks [@seepine](https://github.com/seepine)! - feat(np-table): add search input support

## 0.1.0-beta.20

### Minor Changes

- [`fcb2089`](https://github.com/seepine/naive-plus/commit/fcb2089f2b7cfda876c36c6474766ee170409076) Thanks [@seepine](https://github.com/seepine)! - feat(naive-plus): enhance form, table, upload and fix multiple bugs

- [`d0efa27`](https://github.com/seepine/naive-plus/commit/d0efa27b65589d0ebd9ad6043e8ade0c1b8bf151) Thanks [@seepine](https://github.com/seepine)! - feat(np-form): add footer align support

### Patch Changes

- [`a66168a`](https://github.com/seepine/naive-plus/commit/a66168a28f4ca51dad7f659188da29b71db9deb4) Thanks [@seepine](https://github.com/seepine)! - fix(resolver): import dependent component styles when resolving components

## 0.1.0-beta.19

### Minor Changes

- [`7b2ee65`](https://github.com/seepine/naive-plus/commit/7b2ee65744656887fcc85bc9e35f1cfaf7267b99) Thanks [@seepine](https://github.com/seepine)! - feat(np-table): support dynamic operation options function

- [`fa510b6`](https://github.com/seepine/naive-plus/commit/fa510b6c4cbee38d51192b78bd22d7544705bb5b) Thanks [@seepine](https://github.com/seepine)! - feat(np-form): show submit error message as the footer form item feedback

- [`c5cebab`](https://github.com/seepine/naive-plus/commit/c5cebab941260f5054314e5168b3b04d58ed9cd6) Thanks [@seepine](https://github.com/seepine)! - feat(np-table): expose reload / refresh methods and params for api.fetch

- [`84676ad`](https://github.com/seepine/naive-plus/commit/84676ad4090f4d3d3b3efed60b127dcbdc29a322) Thanks [@seepine](https://github.com/seepine)! - feat(np-table): support headerLeft / headerRight / footerLeft via option.slots

### Patch Changes

- [`7b6b4bc`](https://github.com/seepine/naive-plus/commit/7b6b4bc2241bd173d970429609c80f0b5fd7e4ff) Thanks [@seepine](https://github.com/seepine)! - feat(np-table): support row data and index in onSelect callback

- [`8de18da`](https://github.com/seepine/naive-plus/commit/8de18da493a1d4212058dd910d1244743c0e5335) Thanks [@seepine](https://github.com/seepine)! - fix(np-form): fix enter-to-submit detection and upload rules, refine components

- [`29119b7`](https://github.com/seepine/naive-plus/commit/29119b7ceb6a36f355dc2f07ccbe2286aafa52e3) Thanks [@seepine](https://github.com/seepine)! - docs(np-table): add display control docs, demos and tests

## 0.1.0-beta.18

### Patch Changes

- [`3858c88`](https://github.com/seepine/naive-plus/commit/3858c88706595c7ccbd40dd0261a44603a0d989c) Thanks [@seepine](https://github.com/seepine)! - fix(np-form): use label slot instead of prop to support VNode labels

## 0.1.0-beta.17

### Patch Changes

- [#30](https://github.com/seepine/naive-plus/pull/30) [`fd34db5`](https://github.com/seepine/naive-plus/commit/fd34db5866bb6beaacfeb38dfe6c5f023b79f29b) Thanks [@seepine](https://github.com/seepine)! - fix(np-form): correct checkbox column value type for grouped selections

## 0.1.0-beta.16

### Minor Changes

- [#28](https://github.com/seepine/naive-plus/pull/28) [`bfe9356`](https://github.com/seepine/naive-plus/commit/bfe935697900ec5c34e29a057d473a46eeb0a7ac) Thanks [@seepine](https://github.com/seepine)! - feat(np-form): expose submit and reset methods on form instance

## 0.1.0-beta.15

### Minor Changes

- [#24](https://github.com/seepine/naive-plus/pull/24) [`e84ecff`](https://github.com/seepine/naive-plus/commit/e84ecff90811c9221c910b1ae6b7e049f192d6f8) Thanks [@seepine](https://github.com/seepine)! - chore(deps): bump @vitejs/plugin-vue-jsx to ^3.1.0

### Patch Changes

- [#26](https://github.com/seepine/naive-plus/pull/26) [`d34b485`](https://github.com/seepine/naive-plus/commit/d34b485d672c6fe6b062cc7cfec20745a44e977b) Thanks [@niloubot](https://github.com/niloubot)! - fix(np-table): default `formProps` to `{}` in `buildFormColumns` to avoid destructuring `undefined`

## 0.1.0-beta.14

### Minor Changes

- [#20](https://github.com/seepine/naive-plus/pull/20) [`b34e716`](https://github.com/seepine/naive-plus/commit/b34e7161002f12122f3b9e5129bc26a0394ab72a) Thanks [@seepine](https://github.com/seepine)! - feat(np-form): add validateFields method for partial form validation

### Patch Changes

- [#22](https://github.com/seepine/naive-plus/pull/22) [`24ea872`](https://github.com/seepine/naive-plus/commit/24ea872ee947facdf5412837aa1a3ece606465ff) Thanks [@seepine](https://github.com/seepine)! - fix(np-form): reset input controls when model data becomes undefined

## 0.1.0-beta.13

### Patch Changes

- [#18](https://github.com/seepine/naive-plus/pull/18) [`a9e282b`](https://github.com/seepine/naive-plus/commit/a9e282b0057ae26189c4eca5b448ac26b053671a) Thanks [@niloubot](https://github.com/niloubot)! - fix(np-cell): allow long text to wrap in left area

## 0.1.0-beta.12

### Minor Changes

- [#15](https://github.com/seepine/naive-plus/pull/15) [`32453fc`](https://github.com/seepine/naive-plus/commit/32453fcbf2ee53494dd91d421ce81818e35a22fd) Thanks [@seepine](https://github.com/seepine)! - feat(np-cell): relocate bordered divider below body and move footer into content column

## 0.1.0-beta.11

### Minor Changes

- [#13](https://github.com/seepine/naive-plus/pull/13) [`e06e3f2`](https://github.com/seepine/naive-plus/commit/e06e3f2c7523d13165847489341ee0b61e443ba5) Thanks [@seepine](https://github.com/seepine)! - refactor(np-cell): extract RenderContent component and unify CustomVNode type

### Patch Changes

- [#13](https://github.com/seepine/naive-plus/pull/13) [`0445a24`](https://github.com/seepine/naive-plus/commit/0445a24f8591b1225edbc127f5f4329202b35fb6) Thanks [@seepine](https://github.com/seepine)! - fix(np-form): remove unused rule parameter from validator examples

- [#13](https://github.com/seepine/naive-plus/pull/13) [`2ab9206`](https://github.com/seepine/naive-plus/commit/2ab920657beb7861940793c73616d8ba1b9966e5) Thanks [@seepine](https://github.com/seepine)! - chore(tsconfig): add paths alias for naive-plus module resolution

## 0.1.0-beta.10

### Minor Changes

- [`04bbd96`](https://github.com/seepine/naive-plus/commit/04bbd962cf1a7645ec7b4ad88ca8b7e1c4479661) Thanks [@seepine](https://github.com/seepine)! - feat(np-cell): add footer slot/prop and support render functions for content

## 0.1.0-beta.9

### Minor Changes

- [#10](https://github.com/seepine/naive-plus/pull/10) [`abcbbf1`](https://github.com/seepine/naive-plus/commit/abcbbf1a8039555123aa1112548b8f2021b940ef) Thanks [@seepine](https://github.com/seepine)! - chore(naive-plus): simplify package exports field

## 0.1.0-beta.8

### Minor Changes

- [`de2a605`](https://github.com/seepine/naive-plus/commit/de2a60557dbcad0fa75e7130c900a3cdc9c90d46) Thanks [@seepine](https://github.com/seepine)! - feat(np-cell-group): split cell group into its own module

- [`3c612df`](https://github.com/seepine/naive-plus/commit/3c612dfa38755130d41dd076f31738d785e91e6d) Thanks [@seepine](https://github.com/seepine)! - refactor(np-cell-group): rename option type to NpCellGroupOption

## 0.1.0-beta.7

### Minor Changes

- [`371a774`](https://github.com/seepine/naive-plus/commit/371a774cf5a86316ee0ee4d38a131ee640c67e02) Thanks [@seepine](https://github.com/seepine)! - feat(cell): add NpCell and NpCellGroup components

- [`814da95`](https://github.com/seepine/naive-plus/commit/814da955ba3f1639007e5445a58275f243c1f7fc) Thanks [@seepine](https://github.com/seepine)! - feat(cell): add key-based selection support to NpCellGroup

- [`b4f8979`](https://github.com/seepine/naive-plus/commit/b4f8979a1bb1e318244402534f8fb0baf88e20c4) Thanks [@seepine](https://github.com/seepine)! - feat(filter): add searchable filter options with scrollable popover

- [`132efcf`](https://github.com/seepine/naive-plus/commit/132efcffdc70649366c5af1b33adff73717ce439) Thanks [@seepine](https://github.com/seepine)! - refactor(filter): move scrollbar wrapper from parent to filter item component

- [`15b4888`](https://github.com/seepine/naive-plus/commit/15b4888588e503eed3d59f1a7cb3b7b8c7298afa) Thanks [@seepine](https://github.com/seepine)! - feat: add NpFilter and NpTable components

- [`c6d3eef`](https://github.com/seepine/naive-plus/commit/c6d3eef6cf039721283727c599f4392da05799cb) Thanks [@seepine](https://github.com/seepine)! - feat(cell): add bordered and description props to NpCell

- [`602cd64`](https://github.com/seepine/naive-plus/commit/602cd6428524a4ba7140863ee9bf4c13a1d1287d) Thanks [@seepine](https://github.com/seepine)! - refactor(filter): replace custom filter option with NpCellGroup-based implementation

- [`ad97d5a`](https://github.com/seepine/naive-plus/commit/ad97d5a5ed165850941b6ad85b2c810b837fbabc) Thanks [@seepine](https://github.com/seepine)! - feat(np-table): introduce table props sanitizer and operation action component

- [`cb2a7fa`](https://github.com/seepine/naive-plus/commit/cb2a7fae387afd77d8e0af470aa1544b7f5fb21a) Thanks [@seepine](https://github.com/seepine)! - feat(cell): add hover prop to control cell hover state

## 0.1.0-beta.6

### Patch Changes

- [`2c77e89`](https://github.com/seepine/naive-plus/commit/2c77e8944d073597f0a994b08718e7503347e7b0) Thanks [@seepine](https://github.com/seepine)! - fix(np-form-item): fix type assertion of input

- [`f70a865`](https://github.com/seepine/naive-plus/commit/f70a865b2635bf5c53c8eb4df0bd63baafabb4b2) Thanks [@seepine](https://github.com/seepine)! - feat(np-form): enhance form components with slot support

## 0.1.0-beta.5

### Patch Changes

- [`8e347b7`](https://github.com/seepine/naive-plus/commit/8e347b7dcf7f62d97991c079d79849cf029d466d) Thanks [@seepine](https://github.com/seepine)! - fix(resolver): update component name check to use prefix

## 0.1.0-beta.4

### Patch Changes

- [`f604100`](https://github.com/seepine/naive-plus/commit/f6041004967db80c1797d02e2e1aa924506308f1) Thanks [@seepine](https://github.com/seepine)! - fix(np-checkbox): adjust loading spin style

## 0.1.0-beta.3

### Patch Changes

- [`715da44`](https://github.com/seepine/naive-plus/commit/715da44fb20b0b89279ff03456660ee0aac519bc) Thanks [@seepine](https://github.com/seepine)! - fix: update package.json exports for dist and es directories

## 0.1.0-beta.2

### Patch Changes

- [`b8b8104`](https://github.com/seepine/naive-plus/commit/b8b810494fef711630cbd05dca692ad2cfb60c72) Thanks [@seepine](https://github.com/seepine)! - fix: update imports for naive-plus and resolver paths

- [`159e84b`](https://github.com/seepine/naive-plus/commit/159e84bb4ec8288781d9070009d66c933b977683) Thanks [@seepine](https://github.com/seepine)! - fix: update CSS import paths in client configuration and package.json

## 0.1.0-beta.1

### Patch Changes

- [`a2e4bab`](https://github.com/seepine/naive-plus/commit/a2e4babff0112eeadb0fb6fd3a0c4b1872c8bc32) Thanks [@seepine](https://github.com/seepine)! - support np-form

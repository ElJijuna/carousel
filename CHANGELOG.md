## [1.2.2](https://github.com/ElJijuna/carousel/compare/v1.2.1...v1.2.2) (2026-12-14)

### Bug Fixes

* add markdown linting to verification step in release workflow ([5d4e788](https://github.com/ElJijuna/carousel/commit/5d4e7886a99ab02fe6037ded49e5b2ced66bbfca))
* enhance accessibility announcements for reduced motion users during autoplay ([e680322](https://github.com/ElJijuna/carousel/commit/e680322350ff612a8bcb1df040a86b47a4f9b70f))
* enhance carousel progress tracking to prevent page jumps during drag events ([652b65b](https://github.com/ElJijuna/carousel/commit/652b65b58006b931c699a67cc5db67920d360093))
* improve accessibility announcements by preventing unnecessary announcements on status label changes and layout adjustments ([5327e74](https://github.com/ElJijuna/carousel/commit/5327e7461bdee8059b1ee4acfbc58a0ac9d29d7e))
* update defaultPage behavior to hold until enough pages exist and clamp into range ([512fd14](https://github.com/ElJijuna/carousel/commit/512fd14483ac2b54c6288ca1eae361edd984bd78))

## [1.2.1](https://github.com/ElJijuna/carousel/compare/v1.2.0...v1.2.1) (2026-10-10)

### Bug Fixes

* use JS driver for animation to prevent card disappearance on iOS after flip ([3b17487](https://github.com/ElJijuna/carousel/commit/3b17487871a7c0751dabb9701e9002c7bd0a3c82))

### Documentation

* add new stories for Carousel component including Navigation, Recipes, and Transitions ([33a0e73](https://github.com/ElJijuna/carousel/commit/33a0e735af4cb9722ab395b6b3d81f4ae8624dbc))

## [1.2.0](https://github.com/ElJijuna/carousel/compare/v1.1.0...v1.2.0) (2026-10-10)

### Features

* add tap-to-flip functionality for card mode and update related tests ([e6b39ee](https://github.com/ElJijuna/carousel/commit/e6b39eed0d3c4038479c6092d70b92ac29bcaac7))

### Bug Fixes

* add test for upright face handling during animation and improve CardTrack logic ([9deab31](https://github.com/ElJijuna/carousel/commit/9deab31398c74558223e0e711026d7b13091f498))

## [1.1.0](https://github.com/ElJijuna/carousel/compare/v1.0.0...v1.1.0) (2026-10-10)

### Features

* implement autoplay functionality with shared clock for carousel indicators ([980b3af](https://github.com/ElJijuna/carousel/commit/980b3af9999faeb28db9b680a6a35bca41c50a98))

### Refactoring

* simplify ESLint configuration by using createEslintConfig ([d7378c5](https://github.com/ElJijuna/carousel/commit/d7378c50edb44fd8f0a3d9b3d5208957dc9c4b15))

## [1.0.0](https://github.com/ElJijuna/carousel/compare/v0.7.0...v1.0.0) (2026-10-10)

### ⚠ BREAKING CHANGES

* add card mode to Carousel for 3D flip transitions

### Features

* add card mode to Carousel for 3D flip transitions ([9b812bc](https://github.com/ElJijuna/carousel/commit/9b812bce722e0182cb7e7c2b917fc1607ff7f46c))

## [0.7.0](https://github.com/ElJijuna/carousel/compare/v0.6.0...v0.7.0) (2026-10-06)

### Features

* add transition effects (scale, fade, parallax) with corresponding tests and Storybook examples ([33f7001](https://github.com/ElJijuna/carousel/commit/33f7001fb89b1f6bee78d85863b659d1fb6ae26a))
* enhance overscroll behavior for finite and infinite carousel tracks ([df2bbe5](https://github.com/ElJijuna/carousel/commit/df2bbe5394cf87da6cc7cb38f5e6680cd727d85d))

## [0.6.0](https://github.com/ElJijuna/carousel/compare/v0.5.0...v0.6.0) (2026-10-06)

### Features

* add 'bleed' prop to Carousel for extended track visibility and update tests ([6f7d92b](https://github.com/ElJijuna/carousel/commit/6f7d92bccb6a778157cbd044136abea04c0c72f5))
* add 'slideHeight' prop to Carousel for height-stretching slides and update documentation and tests ([c777010](https://github.com/ElJijuna/carousel/commit/c7770104032a7dd8ac38d954010cf14da3107ea8))
* add DefaultDot component for pagination with keyboard support ([b3c06b8](https://github.com/ElJijuna/carousel/commit/b3c06b895eb3a3b3df638cceb12bf761fdc10f48))
* add Jest package resolution and testing utilities for export conditions ([d8e7098](https://github.com/ElJijuna/carousel/commit/d8e7098dec9ad0bb839a2540f6a555a87c3a7bcd))
* add overlay pagination with customizable placement and insets, including tests and documentation updates ([d028bb0](https://github.com/ElJijuna/carousel/commit/d028bb0bdac34b8858aa211f5bb0a81a84bf58db))
* add testing documentation and utilities for Carousel component, including layout helper and related tests ([6d306e9](https://github.com/ElJijuna/carousel/commit/6d306e9db30e754cf8cbac00f20e901ebbae1580))
* enhance autoplay functionality to respect OS reduce motion setting and update related tests and documentation ([692f46b](https://github.com/ElJijuna/carousel/commit/692f46b1f24a850b858233ed474d38f9708837ac))
* update markdownlint and commitlint configurations for improved linting rules ([ab976ef](https://github.com/ElJijuna/carousel/commit/ab976ef323d53611ab3c2d7b5b0538083b0672d6))

## [0.5.0](https://github.com/ElJijuna/carousel/compare/v0.4.1...v0.5.0) (2026-09-01)

### Features

* add carousel example recipes and TypeScript configuration ([5a582ba](https://github.com/ElJijuna/carousel/commit/5a582ba3d557da55fbfda986336b8f123d374004))

### Documentation

* update package.json dependencies and add theme file ([221afd7](https://github.com/ElJijuna/carousel/commit/221afd721a5042c73f082b0f8498936a2c2139d3))

## [0.4.1](https://github.com/ElJijuna/carousel/compare/v0.4.0...v0.4.1) (2026-09-01)

### Bug Fixes

* add gallery component with synchronized thumbnail strip and photo display ([e11f5e7](https://github.com/ElJijuna/carousel/commit/e11f5e7cc3dd915afb486fb760e1ea24ddd6b365))

### Documentation

* add coverflow component with scaling and fading effects for album covers ([0ecca24](https://github.com/ElJijuna/carousel/commit/0ecca24e8e75ce85f5903addfe9a7029efcc85cb))
* add day calendar component with agenda display and navigation controls ([d636e88](https://github.com/ElJijuna/carousel/commit/d636e88b6f12bd04c706255a41b1aa2ddb8e12a0))
* enhance viewport options and update day calendar tests for improved responsiveness ([a728624](https://github.com/ElJijuna/carousel/commit/a72862468904ced2d615ef0a80fd4e64f9a2fa03))

## [0.4.0](https://github.com/ElJijuna/carousel/compare/v0.3.0...v0.4.0) (2026-08-31)

### Features

* introduce CarouselSlideContext and useCarouselSlide hook for slide state management ([7f4dcde](https://github.com/ElJijuna/carousel/commit/7f4dcdeeaece2bb12b4e0b2e69305f142d569bd8))

## [0.3.0](https://github.com/ElJijuna/carousel/compare/v0.2.0...v0.3.0) (2026-08-31)

### Features

* enhance accessibility features for keyboard navigation in carousel ([ea3da1b](https://github.com/ElJijuna/carousel/commit/ea3da1b2a876f8e7356a84a3c318006d1851a7e2))
* enhance carousel functionality with improved story opening and resizing handling ([9ad6627](https://github.com/ElJijuna/carousel/commit/9ad6627a0bfdf888dceb22f421ea34b4b80ed74d))
* fill the height the carousel is given ([eaebc67](https://github.com/ElJijuna/carousel/commit/eaebc67705af1f89116c0c68efd981487853c56f))

### Documentation

* add autodocs support and improve splitBody styling for better layout ([2dcaf97](https://github.com/ElJijuna/carousel/commit/2dcaf975ac03142106209282387761e6440c08a7))
* add CreditCards story and mock data for credit card carousel ([6abfb76](https://github.com/ElJijuna/carousel/commit/6abfb76982b08b012d5ed203d52c5581eb2d7429))
* add PageLayout and PageFooter components with mock data for onboarding carousel ([2d0fa45](https://github.com/ElJijuna/carousel/commit/2d0fa4545f3825a026da9dcefb867b0aa347793a))
* add SplitCards story with mock data and images for enhanced carousel presentation ([dfeecf2](https://github.com/ElJijuna/carousel/commit/dfeecf23119b2b23b77937bb187b66b325035f30))
* backfill 0.1.0 section in changelog ([f3cb68a](https://github.com/ElJijuna/carousel/commit/f3cb68a67dbe5171e1c84608e9e615ec5215b46d))
* enhance Carousel stories with improved argTypes and mock data adjustments ([e8079ae](https://github.com/ElJijuna/carousel/commit/e8079aeff352970930212a4e580256c0389a9fa8))

## [0.2.0](https://github.com/ElJijuna/carousel/compare/v0.1.0...v0.2.0) (2026-08-31)

### Features

* add Storybook workflow and update main configuration for GitHub Pages deployment ([631cbd8](https://github.com/ElJijuna/carousel/commit/631cbd8d90f9d726b2b9c3412cbb6a6f234a1515))

### Bug Fixes

* update release workflow and package.json to include CHANGELOG.md ([6f92891](https://github.com/ElJijuna/carousel/commit/6f92891a0bb873159992de01019978f818f74906))

## 0.1.0 (2026-08-30)

### Features

* add carousel hooks and utilities for improved functionality ([5751de4](https://github.com/ElJijuna/carousel/commit/5751de48e14222030bd1f33d5086c87f0d9abb93))
* Add responsive utility functions for handling layout based on container width ([0723810](https://github.com/ElJijuna/carousel/commit/07238104bf86e3e3b838502a1fbc08321202dd28))
* Implement geometry calculations for carousel layout and paging ([53ee4e2](https://github.com/ElJijuna/carousel/commit/53ee4e272b889789e0717714cb67046e47d068a9))
* Add type definitions for carousel components and responsive behavior ([4e6c846](https://github.com/ElJijuna/carousel/commit/4e6c8465e96a2a8ede3de0f7a0da3a6224b05bb6))

### Refactoring

* clean up code formatting and improve readability in geometry and responsive utilities ([16389bc](https://github.com/ElJijuna/carousel/commit/16389bc274c6eb0be65e9150f6309061213ca3e5))

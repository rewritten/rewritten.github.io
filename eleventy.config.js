import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';
import cssnano from 'cssnano';

export default function (eleventyConfig) {
  eleventyConfig.addTemplateFormats('css');

  eleventyConfig.addExtension('css', {
    outputFileExtension: 'css',
    compile: async (content, inputPath) => {
      if (!inputPath.endsWith('input.css')) return;
      return async () => {
        const result = await postcss([tailwindcss, cssnano]).process(content, {
          from: inputPath,
        });
        return result.css;
      };
    },
  });

  eleventyConfig.amendLibrary('md', mdLib => mdLib.set({ breaks: true }));

  eleventyConfig.addPassthroughCopy('src/favicon.svg');

  return {
    dir: {
      input: 'src',
      output: '_site',
    },
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  };
}

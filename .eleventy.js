module.exports = function(eleventyConfig) {
  // Tell Eleventy to copy the 'css' directory to the output folder
  eleventyConfig.addPassthroughCopy("./src/css/");

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes" // Folder for layout templates
    }
  };
};
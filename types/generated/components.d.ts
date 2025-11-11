import type { Schema, Struct } from "@strapi/strapi";

export interface ComponentsAuthorInfo extends Struct.ComponentSchema {
  collectionName: "components_components_author_infos";
  info: {
    displayName: "authorInfo";
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<"In the world of pots and pans, I'm on a mission to turn every meal into a masterpiece. Cooks Delight is not just a blog; it's a shared space where the love for food transcends boundaries. Here, we celebrate the art of crafting meals that not only nourish the body but also feed the soul.">;
    Image: Schema.Attribute.Media<"images"> & Schema.Attribute.Required;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<"Isabella Russo">;
  };
}

export interface ComponentsBadge extends Struct.ComponentSchema {
  collectionName: "components_components_badges";
  info: {
    displayName: "badge";
  };
  attributes: {
    badgeType: Schema.Attribute.Enumeration<
      ["primary", "secondary", "accent", "transparent"]
    > &
      Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsBullet extends Struct.ComponentSchema {
  collectionName: "components_components_bullets";
  info: {
    displayName: "bullet";
  };
  attributes: {
    bullet: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsEquipment extends Struct.ComponentSchema {
  collectionName: "components_components_equipment";
  info: {
    displayName: "equipment";
  };
  attributes: {
    bullet: Schema.Attribute.Component<"components.bullet", true> &
      Schema.Attribute.Required;
  };
}

export interface ComponentsFeature extends Struct.ComponentSchema {
  collectionName: "components_components_features";
  info: {
    displayName: "feature";
  };
  attributes: {
    image: Schema.Attribute.Media<"images"> & Schema.Attribute.Required;
    paragraph: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsFollow extends Struct.ComponentSchema {
  collectionName: "components_components_follows";
  info: {
    displayName: "follow";
  };
  attributes: {
    SocialLinks: Schema.Attribute.Component<"components.link", true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsHeroSectionTips extends Struct.ComponentSchema {
  collectionName: "components_components_hero_section_tips";
  info: {
    displayName: "heroSectionTips";
  };
  attributes: {
    features: Schema.Attribute.Component<"components.feature", true>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    paragraph: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface ComponentsIngredients extends Struct.ComponentSchema {
  collectionName: "components_components_ingredients";
  info: {
    displayName: "ingredients";
  };
  attributes: {
    bullet: Schema.Attribute.Component<"components.bullet", true> &
      Schema.Attribute.Required;
  };
}

export interface ComponentsLink extends Struct.ComponentSchema {
  collectionName: "components_components_links";
  info: {
    displayName: "link";
  };
  attributes: {
    btnType: Schema.Attribute.Enumeration<
      ["primary", "secondary", "accent", "transparent"]
    >;
    isBtn: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsNutritionBullet extends Struct.ComponentSchema {
  collectionName: "components_components_nutrition_bullets";
  info: {
    displayName: "nutritionBullet";
  };
  attributes: {
    stats: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsNutritionalValue extends Struct.ComponentSchema {
  collectionName: "components_components_nutritional_values";
  info: {
    displayName: "nutritionalValue";
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    nutritionBullet: Schema.Attribute.Component<
      "components.nutrition-bullet",
      true
    > &
      Schema.Attribute.Required;
    subHeading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsPalette extends Struct.ComponentSchema {
  collectionName: "components_components_palettes";
  info: {
    displayName: "palette";
  };
  attributes: {
    image: Schema.Attribute.Media<"images"> & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsSocialLinks extends Struct.ComponentSchema {
  collectionName: "components_components_social_links";
  info: {
    displayName: "socialLinks";
  };
  attributes: {
    facebookURL: Schema.Attribute.String;
    instagramURL: Schema.Attribute.String;
    twitterURL: Schema.Attribute.String;
    youtubeURL: Schema.Attribute.String;
  };
}

export interface LayoutAboutInfoSection extends Struct.ComponentSchema {
  collectionName: "components_layout_about_info_sections";
  info: {
    displayName: "aboutInfoSection";
  };
  attributes: {
    description: Schema.Attribute.RichText & Schema.Attribute.Required;
    gallery: Schema.Attribute.Media<"images", true> & Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<"images"> & Schema.Attribute.Required;
    sign: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutAboutSection extends Struct.ComponentSchema {
  collectionName: "components_layout_about_sections";
  info: {
    displayName: "aboutSection";
  };
  attributes: {
    badge: Schema.Attribute.Component<"components.badge", false> &
      Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    herozentalImage: Schema.Attribute.Media<"images"> &
      Schema.Attribute.Required;
    link: Schema.Attribute.Component<"components.link", false>;
    paragraph: Schema.Attribute.Text & Schema.Attribute.Required;
    squareImage: Schema.Attribute.Media<"images"> & Schema.Attribute.Required;
    verticalImage: Schema.Attribute.Media<"images"> & Schema.Attribute.Required;
  };
}

export interface LayoutExploreSection extends Struct.ComponentSchema {
  collectionName: "components_layout_explore_sections";
  info: {
    displayName: "exploreSection";
  };
  attributes: {
    badge: Schema.Attribute.Component<"components.badge", false>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    link: Schema.Attribute.Component<"components.link", false> &
      Schema.Attribute.Required;
    palettes: Schema.Attribute.Component<"components.palette", true> &
      Schema.Attribute.Required;
    paragraph: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface LayoutFeaturedRecipes extends Struct.ComponentSchema {
  collectionName: "components_layout_featured_recipes";
  info: {
    displayName: "featuredRecipes";
  };
  attributes: {
    blogs: Schema.Attribute.Relation<"oneToMany", "api::blog.blog">;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: "components_layout_footers";
  info: {
    displayName: "footer";
  };
  attributes: {
    copyRight: Schema.Attribute.String & Schema.Attribute.Required;
    logo: Schema.Attribute.Media<"images" | "files" | "videos" | "audios"> &
      Schema.Attribute.Required;
    menuItems: Schema.Attribute.Component<"components.link", true>;
    socialLinks: Schema.Attribute.Component<"components.social-links", false> &
      Schema.Attribute.Required;
  };
}

export interface LayoutHeader extends Struct.ComponentSchema {
  collectionName: "components_layout_headers";
  info: {
    displayName: "header";
  };
  attributes: {
    btn: Schema.Attribute.Component<"components.link", false>;
    enableSearch: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    logo: Schema.Attribute.Media<"images"> & Schema.Attribute.Required;
    menuItems: Schema.Attribute.Component<"components.link", true>;
  };
}

export interface LayoutHeroSection extends Struct.ComponentSchema {
  collectionName: "components_layout_hero_sections";
  info: {
    displayName: "heroSection";
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<"images"> &
      Schema.Attribute.Required;
    btn: Schema.Attribute.Component<"components.link", false> &
      Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    subHeading: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface LayoutHeroSectionAboutPage extends Struct.ComponentSchema {
  collectionName: "components_layout_hero_section_about_pages";
  info: {
    displayName: "heroSectionAboutPage";
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    link: Schema.Attribute.Component<"components.link", false> &
      Schema.Attribute.Required;
    paragraph: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface LayoutNewestRecipes extends Struct.ComponentSchema {
  collectionName: "components_layout_newest_recipes";
  info: {
    displayName: "newestRecipes";
  };
  attributes: {
    blogs: Schema.Attribute.Relation<"oneToMany", "api::blog.blog">;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutNourishingSection extends Struct.ComponentSchema {
  collectionName: "components_layout_nourishing_sections";
  info: {
    displayName: "nourishingSection";
  };
  attributes: {
    blogs: Schema.Attribute.Relation<"oneToMany", "api::blog.blog">;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutRecipes extends Struct.ComponentSchema {
  collectionName: "components_layout_recipes";
  info: {
    displayName: "recipes";
  };
  attributes: {
    badgeText: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    tags: Schema.Attribute.Relation<"oneToMany", "api::tag.tag">;
    veganImage: Schema.Attribute.Media<"images"> & Schema.Attribute.Required;
  };
}

export interface LayoutSubscripeSection extends Struct.ComponentSchema {
  collectionName: "components_layout_subscripe_sections";
  info: {
    displayName: "newsletterSection";
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<"images"> &
      Schema.Attribute.Required;
    formText: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<"subscripe">;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    inputPlaceholder: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<"Email Address">;
    paragraph: Schema.Attribute.Text & Schema.Attribute.Required;
    subHeading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutTipsSection extends Struct.ComponentSchema {
  collectionName: "components_layout_tips_sections";
  info: {
    displayName: "tipsSection";
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    tips: Schema.Attribute.Relation<"oneToMany", "api::tip.tip">;
  };
}

declare module "@strapi/strapi" {
  export module Public {
    export interface ComponentSchemas {
      "components.author-info": ComponentsAuthorInfo;
      "components.badge": ComponentsBadge;
      "components.bullet": ComponentsBullet;
      "components.equipment": ComponentsEquipment;
      "components.feature": ComponentsFeature;
      "components.follow": ComponentsFollow;
      "components.hero-section-tips": ComponentsHeroSectionTips;
      "components.ingredients": ComponentsIngredients;
      "components.link": ComponentsLink;
      "components.nutrition-bullet": ComponentsNutritionBullet;
      "components.nutritional-value": ComponentsNutritionalValue;
      "components.palette": ComponentsPalette;
      "components.social-links": ComponentsSocialLinks;
      "layout.about-info-section": LayoutAboutInfoSection;
      "layout.about-section": LayoutAboutSection;
      "layout.explore-section": LayoutExploreSection;
      "layout.featured-recipes": LayoutFeaturedRecipes;
      "layout.footer": LayoutFooter;
      "layout.header": LayoutHeader;
      "layout.hero-section": LayoutHeroSection;
      "layout.hero-section-about-page": LayoutHeroSectionAboutPage;
      "layout.newest-recipes": LayoutNewestRecipes;
      "layout.nourishing-section": LayoutNourishingSection;
      "layout.recipes": LayoutRecipes;
      "layout.subscripe-section": LayoutSubscripeSection;
      "layout.tips-section": LayoutTipsSection;
    }
  }
}

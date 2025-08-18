export interface HeroImageSectionProps {
  props: {
    button_link: {
      value: string;
    };
    button_text: {
      value: string;
    };
    description: {
      value: string;
    };
    heading: {
      value: string;
    };
    invert_button_color: {
      value: string;
    };
    mobile_banner: {
      value: string;
    };
    overlay_option: {
      value: string;
    };
    padding_bottom: {
      value: string;
    };
    padding_top: {
      value: string;
    };
    text_alignment_desktop: {
      value: string;
    };
    text_alignment_mobile: {
      value: string;
    };
    text_placement_desktop: {
      value: string;
    };
    text_placement_mobile: {
      value: string;
    };
  };
  blocks: HeroImageSectionBlock[];
}

export interface HeroImageSectionBlock {
  type: string;
  props: any;
}

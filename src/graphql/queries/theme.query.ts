export const THEME_CONFIG_QUERY = `query theme($themeId: String!) {
  theme(themeId: $themeId) {
    preview_theme {
      id
      applied
      created_at
      styles
      tags
      updated_at
      version
      is_private
      application_id
      marketplace_theme_id
      name
      template_theme_id
      theme_type
      company_id
      src
      config {
        list {
          global_config
          name
        }
        global_schema {
          props {
            category
            id
            info
            label
            type
          }
        }
        current
      }
    }
    theme_pages {
      id
      path
      props
      text
      theme
      type
      value
      created_at
      updated_at
    }
    
  }
}`;

export const APPLIED_THEME_QUERY = `query appliedTheme {
  appliedTheme {
    id
    applied
    available_sections {
      blocks
      label
      name
      props
    }
    config {
      current
    }
    created_at
    font {
      family
    }
    styles
    tags
    updated_at
    version
    is_private
    application_id
    marketplace_theme_id
    meta {
      description
      industry
      slug
      name
    }
    name
    template_theme_id
    theme_type
    company_id
    src
  }
}`;

export const THEME_DATA = `query Theme($themeId: String!, $pageValue: String!){
  theme(themeId: $themeId) {
    theme_page_detail(pageValue: $pageValue) {
      id
      path
      props
      sections {
        label
        name
        id
        custom_css
        source {
          type
          id
          bundle_name
        }
        assets {
          js
          css
        }
        blocks
        predicate {
          zones
          route {
            exact_url
            query
            selected
          }
          screen {
            desktop
            mobile
            tablet
          }
          platform{
            ios
            android
            web
          }

          user {
            anonymous
            authenticated
          }
        }
        props
        preset {
          blocks {
            type
            name
            props 
          }
        }
      }
      sections_meta {
        attributes
      }
      seo {
        description
        title
      }
      text
      theme
      type
      value
    }
  }
}`;

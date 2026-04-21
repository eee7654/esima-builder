// File: packages/builder/src/locales/fa.ts

export const en = {
  builder: {
    shared: {
      tabs: { structure: "Structure", style: "Style", advanced: "Advanced" },
      responsive: "Responsive Settings",
      fields: {
        cssId: "CSS ID",
        visibility: "Visibility on Devices",
        width: "Width",
        height: "Height",
        bgColor: "Background Color",
        padding: "Padding",
        margin: "Margin",
        borderRadius: "Radius",
        borderColor: "Line Color",
        borderStyle: "Line Style",
        borderWidth: "Border Width",
        boxShadow: "Box Shadow",
        opacity: "Transparency",
      },
      options: {
        desktop: "Desktop", laptop: "Laptop", tablet: "tablet", mobile: "mobile",
        auto: "Automatic", screen: "Fullscreen", custom: "Custom", full: "Fullwidth",
        none: "no lines", solid: "simple", dotted: "dotted", dashed: "dashed",
        shadowNone: "no shadow", shadowSm: "subtle (sm)", shadowMd: "normal (md)", shadowLg: "highlighted (lg)",
        top: "top", right: "right", bottom: "bottom", left: "left",
      },
      styleTab: {
        size: "Size",
        bg: "Background",
        spacing: "Spacing",
        border: "Border",
        effects: "Effects"
      },
      advancedTab: {
        idAndClasses: "ID & Classes",
        customId: "CSS ID",
        customClasses: "Custom CSS Classes",
        zIndex: "Z-Index",
        customCss: "Custom CSS",
        customCssHelp: "Use the 'selector' keyword to target this element.",
        customCssPlaceholder: "selector {\n backdrop-filter: blur(10px);\n}\n\nselector:hover {\n transform: scale(1.05);\n}"
      }
    },

    categories: {
      layout: "Structure and layout", typography: "Typography", basic: "Basic Elements", interactive: "Interactive",
    },

    section: {
      fields: { direction: "Arrangement direction", justify: "Horizontal alignment" },
      options: { row: "Horizontal (Row)", col: "Vertical (Column)", start: "Start", center: "Middle", end: "End", between: "Equal spacing" }
    },

    grid: {
      title: "Grid and Columnarity",
      addColumn: "Add New Column",
      columnSettings: "Column Settings",
      layer1: "Layer 1 (Parent)",
      layer2: "Layer 2 (Column)",
      layer3: "Arrangement of the content of this column",
      fields: {
        columns: "Manage Columns",
        direction: "Overall layout direction",
        wrap: "Wrap line in",
        colWidth: "Column width in",
        order: "Order in",
        verticalAlign: "Vertical alignment",
        horizontalAlign: "Horizontal alignment",
      },
      options: {
        stretch: "Stretched (equal height)",
        start: "Left",
        top: "Top",
        center: "Middle",
        end: "Right",
        bottom: "Bottom",
        between: "Equal distance",
        rowDir: "Side by side",
        colDir: "Underneath",
        wrapAuto: "Multi-line",
        wrapNone: "Single-line",
        orderNormal: "Normal",
        orderFirst: "First",
        orderLast: "Last",
      }
    },
    heading: {
      tabs: { structure: "Structure", style: "Style", advanced: "Advanced" },
      options:{
        level:{
          xs:"Very Small",
          sm:"Small",
          md:"Medium",
          lg:"Large",
          xl:"Very Large"
        }
      },
      titleLabel: "Heading Text",
      alignLabel: "Alignment",
      levelLabel: "Level",
      start: "Left",
      center: "Center",
      end: "Right",
      defaultText: "Sample Heading",
    },
    button: {
      title: "Button",
      fields: {
        text: "Button text",
        href: "Link (URL)",
        target: "How to open",
        variant: "Button appearance (Variant)",
        size: "Size (Size)",
      },
      options: {
        self: "On this page",
        blank: "In a new tab",
        solid: "Solid",
        outline: "Outline",
        ghost: "Invisible (Ghost)",
        link: "Link text",
        sm: "Small",
        md: "Medium",
        lg: "Large"
      }
    }
  }
};
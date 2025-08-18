# Store Management

## Overview

The store in this application uses FPI (Frontend Platform Interface) for data management. When GraphQL queries are executed, the data is automatically stored in the store. Users can access this data using FPI getters and also set custom values as needed.

## Key Features

### Automatic Data Storage

- Query data executed from FPI is automatically stored in the store
- No manual store management required for GraphQL query results

### FPI Getters

Users can use FPI getters to fetch values from the store:

```typescript
// Access store data using FPI getters
const productData = useSelector(fpi.getters.PRODUCT_DETAILS);
const cartItems = useSelector(fpi.getters.CART_ITEMS);
```

### Custom Values

Users can set custom values using:

```typescript
// Set custom values
fpi.custom.setValues({
  key: 'value',
  anotherKey: 'anotherValue',
});

// Retrieve custom values
const customValues = useSelector(fpi.getters.CUSTOM_VALUES);
```

## Store Structure

The store is organized into the following root keys:

### Products

- `product_lists` - Product listing data
- `product_listing_meta` - Metadata for product listings
- `search_results` - Search results data
- `product_search_results` - Product search results

### Product

- `product_details` - Detailed product information including:

  - `brand` - Brand information
  - `color` - Product color
  - `item_code` - Product item code
  - `item_type` - Type of item
  - `has_variant` - Whether product has variants
  - `uid` - Unique identifier
  - `product_online_date` - Product online date
  - `grouped_attributes` - Grouped product attributes
  - `attributes` - Product attributes
  - `custom_config` - Custom configuration
  - `media` - Product media (images, videos)
  - `sizes` - Available sizes
  - `custom_order` - Custom order information
  - `custom_meta` - Custom metadata
  - `description` - Product description
  - `discount` - Discount information
  - `highlights` - Product highlights
  - `image_nature` - Image nature
  - `is_dependent` - Dependency status
  - `moq` - Minimum order quantity
  - `name` - Product name
  - `net_quantity` - Net quantity
  - `price` - Pricing information
  - `product_group_tag` - Product group tags
  - `rating` - Product rating
  - `rating_count` - Number of ratings
  - `seo` - SEO information
  - `short_description` - Short description
  - `similars` - Similar products
  - `slug` - Product slug
  - `teaser_tag` - Teaser tags
  - `tryouts` - Tryout information
  - `type` - Product type
  - `variants` - Product variants
  - `action` - Product actions
  - `categories` - Product categories

- `product_variants` - Product variant information
- `product_meta` - Product metadata
- `bulk_price` - Bulk pricing information
- `similar_compare_products` - Similar products for comparison
- `frequently_compared_products` - Frequently compared products
- `product_price_by_slug` - Product pricing by slug
- `product_price_with_fullfillment` - Product pricing with fulfillment
- `product_seller_by_slug` - Product seller information by slug
- `follow_by_id` - Follow functionality by ID
- `follower_count_by_id` - Follower count by ID
- `followed_listing` - Followed product listings
- `fetch_follow_ids` - Fetch follow IDs
- `followed_products` - Followed products
- `unfollow_by_id` - Unfollow functionality by ID

### Cart

- `cart_items` - Cart items
- `buy_now_cart_items` - Buy now cart items
- `checkout_mode` - Checkout mode
- `cart_items_count` - Number of items in cart
- `shipments` - Shipment information
- `ladder_offers` - Ladder offers
- `promotion_offers` - Promotion offers
- `coupons` - Available coupons
- `cart_share_link` - Cart sharing link

### Brands

- `brands` - List of brands
- `brand` - Individual brand information

### Brand

- `brand` - Brand details

### Address

- `address` - Address information
- `address_item` - Individual address items

### Content

- `navigation` - Navigation content
- `seo` - SEO content
- `blog` - Blog content
- `blogs` - Multiple blogs
- `custom_page` - Custom pages
- `faq_data` - FAQ data
- `faqs` - FAQs
- `faqCategory` - FAQ categories
- `faqCategories` - Multiple FAQ categories
- `tags` - Content tags
- `legal_data` - Legal information
- `screen_saver` - Screen saver content
- `support_information` - Support information
- `announcement` - Announcements
- `landing_page` - Landing page content
- `data_loaders` - Data loaders

### Theme

- `theme` - Theme configuration including:
  - `config` - Theme configuration
  - `global_schema` - Global schema
  - `page` - Page configuration
  - `appliedTheme` - Applied theme
  - `assets` - Theme assets
  - `available_sections` - Available sections
  - `sections_meta` - Section metadata
- `page` - Page information
- `themePages` - Theme pages
- `sectionKeys` - Section keys
- `allPages` - All pages

### Configuration

- `application` - Application configuration
- `contact_info` - Contact information
- `app_features` - App features
- `integration_tokens` - Integration tokens
- `deployment_stores` - Deployment stores
- `staff` - Staff information
- `store_details` - Store details
- `currencies` - Currency information

### Logistic

- `countries` - Country information
- `product_tat` - Product turnaround time
- `pincode_details` - Pincode details

### Categories

- `categories` - Category listings

### Category

- `category` - Individual category information

### Collection

- `collection` - Collection information
- `item` - Collection items
- `collections` - Multiple collections

### Auth

- `logged_in` - Login status
- `platform_data` - Platform data
- `user_data` - User data
- `user_fetched` - User fetch status

### Payment

- `payment_options` - Payment options
- `aggregators_config` - Payment aggregator configuration

### Share

- Share functionality

### Order

- Order information

### Custom

- `i18nDetailsKey` - Internationalization details
- `locationDetailsKey` - Location details
- `appHostName` - App host name
- `url` - Current URL
- `currentLocaleDetails` - Current locale details
- `supportedLanguages` - Supported languages
- `sellerDetailsKey` - Seller details
- `defaultCurrency` - Default currency
- `isPdpSsrFetched` - PDP SSR fetch status
- `isProductNotFound` - Product not found status
- `fpiEventproduct.view` - FPI event product view
- `productPromotions` - Product promotions
- `headerHeight` - Header height
- `themeHeaderHeight` - Theme header height
- `countryDetails` - Country details

## Usage Examples

### Accessing Store Data

```typescript
// Get product details
const productDetails = useSelector(fpi.getters.PRODUCT_DETAILS);

// Get cart items
const cartItems = useSelector(fpi.getters.CART_ITEMS);

// Get theme configuration
const themeConfig = useSelector(fpi.getters.THEME_CONFIG);
```

### Setting Custom Values

```typescript
// Set custom values
fpi.custom.setValues({
  userPreference: 'dark',
  lastViewedProduct: 'product-123',
  customFilter: 'price-range',
});

// Retrieve custom values
const customData = useSelector(fpi.getters.CUSTOM_VALUES);
```

### Monitoring Store Changes

```typescript
// Subscribe to store changes
fpi.subscribe(state => {
  console.log('Store updated:', state);
});
```

## Best Practices

1. **Use FPI Getters**: Always use FPI getters to access store data instead of directly accessing the store
2. **Custom Values**: Use `fpi.custom.setValues()` for temporary or user-specific data
3. **Automatic Updates**: Leverage the automatic data storage feature for GraphQL queries
4. **Type Safety**: Ensure proper TypeScript types when working with store data
5. **Performance**: Avoid unnecessary re-renders by using selective getters

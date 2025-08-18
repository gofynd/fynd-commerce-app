export const USER_DATA_QUERY = `query User {
  user {
    logged_in_user {
      id
      account_type
      active
      dob
      first_name
      gender
      last_name
      profile_pic_url
      user_id
      username
      emails {
        active
        email
        primary
        verified
      }
      phone_numbers {
        active
        country_code
        phone
        primary
        verified
      }
    }
    has_password {
        result
    }
  }
  followedListing(
    collectionType: "products"
  ) {
    items{
      uid
    }
    page {
      current
      next_id
      has_previous
      has_next
      item_total
      type
      size
    }
  }
}`;

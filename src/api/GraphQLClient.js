
export class GraphQLClient {
    constructor({ applicationID, applicationToken, domain }) {
      if (!applicationID || !applicationToken || !domain) {
        throw new Error('Invalid options passed to GraphQLClient');
      }
      const creds = `${applicationID}:${applicationToken}`;
      this.auth   = `Bearer ${globalThis.btoa(creds)}`;
      this.domain = domain;
    }
  
    async #executeFetch(query, variables, cookies = {}) {
        console.log("query",query);
        console.log("variables",variables);
        console.log("cookies",cookies);
        console.log("domain",this.domain);
      const cookieHeader = Object.entries(cookies)
        .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
        .join('; ');
  
      const res = await fetch(
        `${this.domain}/service/application/graphql/`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: this.auth,
            cookie:        cookieHeader,
          },
          body: JSON.stringify({ query, variables }),
        }
      );
      if (!res.ok) {
        console.error("error",res);
        throw new Error(`GraphQL request failed ${res.status}`);
      }
      const { data } = await res.json();
      return data;
    }

    async fetchPlatformConfig(query, name, cookies = {}) {
    const variables = { name };
    const data = await this.#executeFetch(query, variables, cookies);
    return data?.platformConfig;
    }
      
  }

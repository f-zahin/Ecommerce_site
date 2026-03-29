

class apiFunctionality {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }

  search() {
    const keyword = this.queryStr.keyword
      ? {
          name: {
            $regex: this.queryStr.keyword,
            $options: "i",
          },
        }
      : {};

    const category = this.queryStr.category
      ? { category: this.queryStr.category }
      : {};

    this.query = this.query.find({
      ...keyword,
      ...category,
    });

    return this;
  }
}


export  {apiFunctionality};
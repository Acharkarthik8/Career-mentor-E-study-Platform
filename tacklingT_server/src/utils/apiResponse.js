class APIResponse {
  static SUCCESS = 0;
  static FAILED = -1;
  static NO_RECORDS = -2;

  static success(message = "Completed Successfully", data = null, recordCount = null) {
    const response = { status: this.SUCCESS, message };
    response.data = data;
    if (recordCount !== null) response.recordCount = recordCount;
    return response;
  }

  static send(data, recordCount = null) {
    const response = { status: this.SUCCESS, message: "" };
    response.data = data;
    if (recordCount !== null) response.recordCount = recordCount;
    return response;
  }

  static failed(message = "Operation Failed") {
    return { status: this.FAILED, message, data: null };
  }

  static noRecords(message = "No records found") {
    return { status: this.NO_RECORDS, message, data: null };
  }
}

module.exports = APIResponse;

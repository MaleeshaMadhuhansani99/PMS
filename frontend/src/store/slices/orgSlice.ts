import { createSlice, PayloadAction } from "@reduxjs/toolkit";import {
  createAsyncThunk,
} from "@reduxjs/toolkit";

import {
  createOrganizationApi,
} from "@/src/services/organizationService";
import { CreateOrganizationRequest, CreateOrganizationResponse, OrganizationState } from "@/src/types/organization";


const initialState: OrganizationState = {
  loading: false,
  success: false,
  error: null,
  organizationId: null,
};

export const createOrganization = createAsyncThunk<
  CreateOrganizationResponse,
  CreateOrganizationRequest,
  { rejectValue: string }
>(
  "organization/createOrganization",
  async (data, { rejectWithValue }) => {
    try {
      return await createOrganizationApi(data);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    }
  }
);

const organizationSlice = createSlice({
  name: "organization",
  initialState,
  reducers: {
    clearOrganizationState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.organizationId = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Request started
      .addCase(createOrganization.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })

      // Request successful
      .addCase(
        createOrganization.fulfilled,
        (state, action) => {
          state.loading = false;
          state.success = true;
          state.organizationId =
            action.payload.organizationId;
          state.error = null;
        }
      )

      // Request failed
      .addCase(
        createOrganization.rejected,
        (state, action) => {
          state.loading = false;
          state.success = false;
          state.error =
            action.payload ||
            "Failed to create organization";
        }
      );
  },
});

export const {
  clearOrganizationState,
} = organizationSlice.actions;

export default organizationSlice.reducer;
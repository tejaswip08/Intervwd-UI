<template>
  <div class="job-opportunities-page">
    <v-toolbar class="toolbar-fixed translucent-toolbar">
      <v-btn variant="text" class="back-btn" icon @click="$router.go(-1)">
        <v-icon>mdi-arrow-left</v-icon>Back
      </v-btn>
      <v-spacer />
      <span class="page-title">Recently Posted Jobs</span>
      <v-spacer />
    </v-toolbar>

    <div class="jobs-grid-section">
      <div v-if="loading" class="loader-overlay">
        <div class="loader">
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>

      <v-row class="mt-4" dense>
        <v-col
          cols="12"
          sm="4"
          md="3"
          v-for="(job, index) in filteredJobs"
          :key="index"
        >
          <v-card
            class="job-card"
            @click.stop="goToJobDetails(job)"
            elevation="3"
          >
            <h3 class="job-title clickable">
              {{ job.job_title }}
            </h3>

            <div class="chips-section">
              <v-chip class="chip" text-color="black" size="small">
                <v-icon start size="small" class="icon-company"
                  >mdi-office-building-outline</v-icon
                >
                {{ job.company_name }}
              </v-chip>

              <v-chip class="chip" text-color="black" size="small">
                <v-icon start size="small" class="icon-experience"
                  >mdi-briefcase-outline</v-icon
                >
                {{ job.experience_level }}
              </v-chip>

              <v-chip class="chip" text-color="black" size="small">
                <v-icon start size="small" class="icon-location"
                  >mdi-map-marker-radius-outline</v-icon
                >
                {{
                  job.job_location === "PHYSICAL"
                    ? job.city + ", " + job.country
                    : "Remote"
                }}
              </v-chip>

              <v-chip class="chip" text-color="black" size="small">
                <v-icon start size="small" class="icon-salary"
                  >mdi-cash-check</v-icon
                >
                {{
                  job.disclose_salary_range ? job.salary_range : "Not Disclosed"
                }}
              </v-chip>
            </div>

            <p class="skils-text mt-2">Job Description</p>
            <p class="job-description">
              {{ job.job_description.slice(0, 200) }}
              {{ job.job_description.length > 200 ? "..." : "" }}
            </p>

            <v-divider class="mt-2 mb-2" />

            <div class="job-footer">
              <v-btn text flat class="code-chip text-capitalize">
                Code: {{ job.job_code }}
              </v-btn>
              <v-btn
                color="green"
                class="get-interviewed-btn"
                @click.stop="goToJobseekerPortal(job)"
              >
                Get Interviewed
              </v-btn>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "JobOpportunities",
  data() {
    return {
      searchQuery: "",
      jobs: [],
      loading: false,
    };
  },
  computed: {
    filteredJobs() {
      if (!this.searchQuery) return this.jobs;
      return this.jobs.filter((job) =>
        [job.job_title, job.company_name, job.city].some((field) =>
          field?.toLowerCase().includes(this.searchQuery.toLowerCase())
        )
      );
    },
  },
  mounted() {
    this.get_browsJobs_list();
  },
  methods: {
    async get_browsJobs_list() {
      this.loading = true;
      try {
        const response = await axios({
          method: "post",
          url: "https://ymyfc6k5s2.execute-api.us-east-1.amazonaws.com/Dev/list_Public_JobDescription",
          data: JSON.stringify({ command: "listPublicJobs" }),
        });
        const data = response.data.data.items ?? [];
        this.jobs = data.map((job) => ({
          job_title: job?.job_title ?? "",
          company_name: job?.company_name ?? "",
          city: job?.city ?? "",
          country: job?.country ?? "",
          job_location: job?.job_location ?? "",
          experience_level: job?.experience_level ?? "",
          job_description: job?.job_description ?? "",
          skills_needed: job?.skills_needed ?? [],
          communication_skills_required:
            job?.communication_skills_required ?? "",
          job_code: job?.job_code ?? "",
          jd_created_on: job?.jd_created_on ?? "",
          disclose_salary_range: job?.disclose_salary_range ?? false,
          salary_range: job?.salary_range ?? "",
        }));
      } catch (err) {
        console.error(
          "Error fetching jobs:",
          err.response?.data ?? err.message
        );
      } finally {
        this.loading = false;
      }
    },
    goToJobseekerPortal(job) {
      window.location.href = `https://jobseeker.intervwd.com/?jobId=${job.job_code}`;
    },
    goToJobDetails(job) {
      this.$store.commit("SET_Details", job);
      this.$router.push("/job-details");
    },
  },
};
</script>

<style scoped>
.back-btn {
  margin-left: 50px !important;
}

.job-opportunities-page {
  background: linear-gradient(135deg, #e8f1ff 0%, #f2f7ff 100%);
  min-height: 100vh;
  padding-top: 40px;
  padding-bottom: 10px;
}

.page-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1a1a1a;
}

.job-card {
  padding: 20px;
  border-radius: 14px;
  margin-bottom: 20px;
  height: 410px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.job-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.job-title {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 6px;
  min-height: 48px;
}

.chips-section {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

/* ✅ Lighter Chips */
.chip {
  font-weight: 500;
  border-radius: 12px;
  padding: 2px 10px;
  background-color: rgb(255, 255, 255) !important; /* very light soft shade */
  color: #333 !important;
  border: 1px solid #e2e8f0; /* subtle border */
}

/* Icon colors - remain vibrant */
.icon-company {
  color: #1976d2 !important; /* Blue for company */
}

.icon-experience {
  color: #388e3c !important; /* Green for experience */
}

.icon-location {
  color: #f57c00 !important; /* Orange for location */
}

.icon-salary {
  color: #c2185b !important; /* Pink for salary */
}

.skils-text {
  font-size: 1rem;
  color: #191818;
  margin-bottom: 6px;
  font-weight: 600;
}

.job-description {
  flex-grow: 1;
  font-size: 0.9rem;
  color: #333;
  margin-bottom: 6px;
  overflow: hidden;
}

.job-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.get-interviewed-btn {
  text-transform: none;
}

.jobs-grid-section {
  width: 100%;
  padding: 40px;
  box-sizing: border-box;
}

.loader-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.loader {
  display: flex;
  gap: 8px;
}

.loader div {
  width: 12px;
  height: 12px;
  background: #1e88e5;
  border-radius: 50%;
  animation: bounce 0.6s infinite alternate;
}

.loader div:nth-child(2) {
  animation-delay: 0.2s;
}

.loader div:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes bounce {
  to {
    transform: translateY(-15px);
    opacity: 0.7;
  }
}

.toolbar-fixed {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 10;
  border-bottom: 1px solid #ddd;
}

.translucent-toolbar {
  background-color: rgba(255, 255, 255, 0.741);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.clickable {
  cursor: pointer;
  transition: color 0.3s;
}

.clickable:hover {
  color: #0a7ce0;
}

.code-chip {
  border-radius: 8px !important;
  /* background-color: white !important; */
  border: 1px solid rgb(219, 215, 215);
}
</style>

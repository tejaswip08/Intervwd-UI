<template>
  <div class="pa-6 main-bg fill-screen">
    <v-container fluid class="h-100">
      <v-row justify="center">
        <v-col cols="12" lg="10" md="12">
          <!-- Candidate Profile Section -->
          <v-card
            v-if="hasProfileData"
            elevation="8"
            rounded="xl"
            class="pa-6 mb-8 clean-card card-hover"
          >
            <div class="section-header mb-4">
              <div class="icon-container mr-3">
                <v-icon color="white" size="24">mdi-account-details</v-icon>
              </div>
              <span class="section-title">Candidate Profile</span>
            </div>
            <v-divider class="mb-4 custom-divider" />

            <v-row align="center">
              <v-col cols="12" md="4" class="text-center">
                <v-avatar size="100" class="mb-4 profile-avatar">
                  <v-img :src="profilePic" alt="Profile Picture" />
                </v-avatar>
                <h3 class="mb-2 profile-name">{{ item.user_name }}</h3>
                <p class="text-caption text-medium-emphasis mb-1">
                  {{ item.user_email_id }}
                </p>
                <p class="text-caption text-medium-emphasis">
                  {{ item.user_city }}, {{ item.user_country }}
                </p>

                <div class="mt-4">
                  <v-btn
                    v-if="resumeUrl"
                    color="primary"
                    outlined
                    @click="openResume"
                  >
                    View Resume
                  </v-btn>
                  <p v-else class="text-caption text-medium-emphasis">
                    No Resume Available
                  </p>
                </div>
              </v-col>

              <v-col cols="12" md="8">
                <v-row>
                  <v-col cols="12" md="6" class="py-2">
                    <div class="detail-card pa-4 rounded-lg">
                      <v-icon color="blue-darken-2" class="mb-2"
                        >mdi-school</v-icon
                      >
                      <div class="detail-label">Qualification</div>
                      <div class="detail-value">{{ item.qualification }}</div>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6" class="py-2">
                    <div class="detail-card pa-4 rounded-lg">
                      <v-icon color="green-darken-2" class="mb-2"
                        >mdi-briefcase</v-icon
                      >
                      <div class="detail-label">Experience</div>
                      <div class="detail-value">{{ item.experience }}</div>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6" class="py-2">
                    <div class="detail-card pa-4 rounded-lg">
                      <v-icon color="orange-darken-2" class="mb-2"
                        >mdi-domain</v-icon
                      >
                      <div class="detail-label">Industry</div>
                      <div class="detail-value">{{ item.industry }}</div>
                    </div>
                  </v-col>

                  <v-col cols="12" md="6" class="py-2">
                    <div class="detail-card pa-4 rounded-lg">
                      <v-icon color="purple-darken-2" class="mb-2"
                        >mdi-certificate</v-icon
                      >
                      <div class="detail-label">Specialization</div>
                      <div class="detail-value">{{ item.specialization }}</div>
                    </div>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-card>

          <!-- Overall Interpretation Section -->
          <v-card
            v-if="hasInterpretationData"
            elevation="8"
            rounded="xl"
            class="pa-6 mb-8 clean-card card-hover"
          >
            <div class="section-header mb-4">
              <div class="icon-container mr-3">
                <v-icon color="white" size="24"
                  >mdi-comment-text-outline</v-icon
                >
              </div>
              <span class="section-title">Overall Interpretation</span>
              <v-spacer></v-spacer>
              <div class="rating-display">
                <div class="rating-score">{{ item.interview_ratings }}/10</div>
                <v-progress-linear
                  :model-value="parseFloat(item.interview_ratings) * 10"
                  height="12"
                  rounded
                  color="blue-darken-2"
                  class="mt-1 score-progress"
                  bg-color="blue-lighten-4"
                >
                  <template v-slot:default="{ value }"
                    ><strong>{{ Math.ceil(value) }}%</strong></template
                  >
                </v-progress-linear>
              </div>
            </div>
            <v-divider class="mb-4 custom-divider" />
            <div class="interpretation-content">
              <v-card
                class="interpretation-card pa-4"
                elevation="2"
                rounded="lg"
              >
                <p class="interpretation-text">
                  {{ item.over_all_interpretation }}
                </p>
              </v-card>
            </div>
          </v-card>
          <!-- Evaluation Details Section -->
          <v-card
            v-if="hasEvaluationData"
            elevation="8"
            rounded="xl"
            class="pa-6 mb-8 clean-card card-hover"
          >
            <div class="section-header mb-4">
              <div class="icon-container mr-3">
                <v-icon color="white" size="24">mdi-chart-bar</v-icon>
              </div>
              <span class="section-title">Evaluation Details</span>
            </div>
            <v-divider class="mb-4 custom-divider" />
            <div class="evaluation-content">
              <v-row>
                <v-col
                  v-for="(ev, i) in item.evaluations"
                  :key="i"
                  cols="12"
                  md="6"
                  class="mb-4"
                >
                  <v-card
                    class="parameter-card pa-4"
                    elevation="2"
                    rounded="lg"
                  >
                    <div class="parameter-header mb-3">
                      <div class="parameter-title">
                        <span class="font-weight-bold">{{ ev.parameter }}</span>
                        <v-chip
                          class="ml-2"
                          color="green-darken-2"
                          size="small"
                          text-color="white"
                          >{{ ev.score }}/10</v-chip
                        >
                      </div>
                    </div>
                    <v-progress-linear
                      :model-value="parseFloat(ev.score) * 10"
                      height="10"
                      rounded
                      color="green-darken-2"
                      class="mb-3"
                      bg-color="green-lighten-4"
                    ></v-progress-linear>
                    <div class="parameter-notes">
                      <v-icon color="grey" size="16" class="mr-1"
                        >mdi-note-outline</v-icon
                      >
                      {{ ev.notes }}
                    </div>
                  </v-card>
                </v-col>
              </v-row>
            </div>
          </v-card>

          <!-- Interview Transcript Section -->
          <v-card
            v-if="hasTranscriptData"
            elevation="8"
            rounded="xl"
            class="pa-6 clean-card card-hover"
          >
            <div class="section-header mb-4">
              <div class="icon-container mr-3">
                <v-icon color="white" size="24">mdi-text-box-outline</v-icon>
              </div>
              <span class="section-title">Interview Transcript</span>
            </div>

            <v-divider class="mb-4 custom-divider" />

            <div class="transcript-chat-box">
              <div
                v-for="(line, idx) in mergeTranscript(item.transcript_text)"
                :key="idx"
                :class="[
                  'chat-line',
                  line.speaker.toLowerCase() === 'user'
                    ? 'chat-me'
                    : 'chat-interviewer',
                ]"
              >
                <div class="chat-meta">
                  {{
                    line.speaker.toLowerCase() === "user" ? "ME" : "INTERVIEWER"
                  }}
                </div>

                <div class="chat-bubble">
                  {{ line.text }}
                </div>
              </div>
            </div>
          </v-card>

          <!-- No Data Message -->
          <v-card
            v-if="!hasAnyData"
            elevation="8"
            rounded="xl"
            class="pa-12 text-center clean-card"
          >
            <v-icon size="64" color="grey-lighten-1" class="mb-4"
              >mdi-information-outline</v-icon
            >
            <h3 class="text-h5 mb-2">No Interview Data Available</h3>
            <p class="text-body-1 text-medium-emphasis">
              The candidate's interview data is not available at the moment.
            </p>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "InterviewReport",
  data() {
    return {
      staticBaseUrl: "https://intervwd-cabinets.s3.us-east-1.amazonaws.com/",
      resumeUrl: "",
      profilePic: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      item: {
        user_name: "",
        user_email_id: "",
        user_city: "",
        user_country: "",
        qualification: "",
        experience: "",
        industry: "",
        specialization: "",
        user_resume_url: "",
        interview_ratings: 0,
        over_all_interpretation: "",
        evaluations: [],
        transcript_text: [],
      },
    };
  },
  computed: {
    // Check if profile data exists
    hasProfileData() {
      return (
        this.item.user_name ||
        this.item.user_email_id ||
        this.item.user_city ||
        this.item.user_country ||
        this.item.qualification ||
        this.item.experience ||
        this.item.industry ||
        this.item.specialization
      );
    },
    // Check if interpretation data exists
    hasInterpretationData() {
      return this.item.interview_ratings && this.item.over_all_interpretation;
    },
    // Check if evaluation data exists
    hasEvaluationData() {
      return this.item.evaluations && this.item.evaluations.length > 0;
    },
    // Check if transcript data exists
    hasTranscriptData() {
      return this.item.transcript_text && this.item.transcript_text.length > 0;
    },
    // Check if any data exists at all
    hasAnyData() {
      return (
        this.hasProfileData ||
        this.hasInterpretationData ||
        this.hasEvaluationData ||
        this.hasTranscriptData
      );
    },
  },
  async mounted() {
    await this.restApiCalMethod();
  },
  methods: {
    async restApiCalMethod() {
      try {
        const response = await axios.post(
          "https://ymyfc6k5s2.execute-api.us-east-1.amazonaws.com/Dev/GetCandidateAssessment",
          {
            command: "getCandidateAssessment",
            user_assessment_url: "http://www.intervwd.com/in/Akil Saji",
          }
        );
        this.item = response.data.data.items;
        if (this.item.user_resume_url) {
          this.resumeUrl = this.staticBaseUrl + this.item.user_resume_url;
        }
      } catch (err) {
        console.error("API Error:", err);
      }
    },
    mergeTranscript(transcript) {
      const merged = [];
      let current = null;
      for (const line of transcript) {
        if (line.text && line.text.includes('"interrupted"')) {
          continue;
        }
        if (current && current.speaker === line.speaker) {
          current.text += " " + line.text;
        } else {
          if (current) merged.push(current);
          current = { ...line };
        }
      }
      if (current) merged.push(current);
      if (
        merged.length > 0 &&
        (merged[0].speaker === "USER" || merged[0].speaker === "user")
      ) {
        merged.shift();
      }

      return merged;
    },
    openResume() {
      if (this.resumeUrl) {
        window.open(this.resumeUrl + "#page=1", "_blank");
      }
    },
    formatTime(index) {
      const baseTime = new Date();
      baseTime.setHours(11, 0, 0);
      baseTime.setMinutes(baseTime.getMinutes() + index * 2);
      return baseTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    },
  },
};
</script>

<style scoped>
.main-bg {
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
}
.clean-card {
  background: white !important;
  border: 1px solid #e8e8e8;
  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.08) !important;
  transition: all 0.3s ease;
}
.card-hover:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12) !important;
}
.section-header {
  display: flex;
  align-items: center;
}
.icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
  box-shadow: 0 4px 8px rgba(25, 118, 210, 0.3);
}
.section-title {
  font-weight: 700;
  font-size: 1.4rem;
  color: #1976d2;
  letter-spacing: 0.5px;
}
.custom-divider {
  border-color: rgba(25, 118, 210, 0.2);
}
.profile-avatar {
  border: 4px solid #e3f2fd;
  box-shadow: 0 4px 15px rgba(33, 150, 243, 0.3);
}
.profile-name {
  font-weight: 700;
  color: #1976d2;
  font-size: 1.5rem;
}
.detail-card {
  background: #f8fbff;
  border: 1px solid #e1f0ff;
  transition: all 0.3s ease;
  height: 100%;
}
.detail-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  background: linear-gradient(to right, #f0f7ff, #ffffff);
}
.detail-label {
  font-size: 0.8rem;
  color: #666;
  font-weight: 600;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.detail-value {
  font-size: 1rem;
  color: #333;
  font-weight: 700;
  line-height: 1.4;
}
.rating-display {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  min-width: 120px;
}
.rating-score {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1976d2;
}
.score-progress {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  max-width: 120px;
}
.interpretation-card {
  background: #f8fbff;
  border-left: 4px solid #42a5f5;
}
.interpretation-text {
  margin: 0;
  line-height: 1.6;
  color: #444;
  font-size: 1rem;
}
.parameter-card {
  transition: all 0.3s ease;
  border-top: 3px solid transparent;
  height: 100%;
}
.parameter-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08) !important;
  border-top: 3px solid #4caf50;
}
.parameter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.parameter-title {
  display: flex;
  align-items: center;
}
.parameter-notes {
  display: flex;
  align-items: flex-start;
  color: #555;
  font-size: 0.95rem;
  line-height: 1.5;
}
.transcript-container {
  max-height: 600px;
  overflow-y: auto;
  padding-right: 8px;
}
.transcript-container::-webkit-scrollbar {
  width: 6px;
}
.transcript-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}
.transcript-container::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 10px;
}
.transcript-container::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
.transcript-msg {
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
}
.transcript-msg:hover {
  transform: translateX(5px);
}
.me-msg {
  border-left-color: #42a5f5;
  background: linear-gradient(to right, #f8fbff, white);
}
.interviewer-msg {
  border-left-color: #66bb6a;
  background: linear-gradient(to right, #f8fff8, white);
}
.avatar-glow {
  box-shadow: 0 0 0 2px white, 0 0 0 4px rgba(66, 165, 245, 0.3);
}
.role-name {
  font-size: 1rem;
  color: #333;
}
.role-time {
  font-size: 0.75rem;
}
.message-content {
  line-height: 1.6;
  color: #444;
}
.fill-screen {
  min-height: 100vh;
}
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.clean-card {
  animation: fadeInUp 0.5s ease forwards;
}
.clean-card:nth-of-type(1) {
  animation-delay: 0.1s;
}
.clean-card:nth-of-type(2) {
  animation-delay: 0.2s;
}
.clean-card:nth-of-type(3) {
  animation-delay: 0.3s;
}
.clean-card:nth-of-type(4) {
  animation-delay: 0.4s;
}
@media (max-width: 960px) {
  .rating-display {
    align-items: center;
    margin-top: 10px;
  }
  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .section-header .v-spacer {
    display: none;
  }
}

/* CHAT UI */
.transcript-chat-box {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-bottom: 20px;
  max-height: 400px;
  overflow-y: auto;
  padding-right: 10px;
}
.transcript-chat-box::-webkit-scrollbar {
  width: 6px;
}
.transcript-chat-box::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 10px;
}
.transcript-chat-box::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

.chat-line {
  display: flex;
  flex-direction: column;
  max-width: 60%;
}

.chat-interviewer {
  align-self: flex-start;
}

.chat-me {
  align-self: flex-end;
}

.chat-meta {
  font-size: 11px;
  margin-bottom: 4px;
  opacity: 0.7;
  font-weight: 600;
}

.chat-bubble {
  padding: 12px 16px;
  border-radius: 16px;
  font-size: 14px;
  line-height: 1.5;
  word-wrap: break-word;
  white-space: pre-wrap;
}

.chat-interviewer .chat-bubble {
  background-color: #eeeeee;
  color: #000;
  border-top-left-radius: 4px;
}

.chat-me .chat-bubble {
  background-color: #1976d2;
  color: white;
  border-top-right-radius: 4px;
}
</style>

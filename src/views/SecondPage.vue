<template>
  <div class="pa-6 main-bg fill-screen">
    <v-container fluid class="h-100">
      <v-row justify="center">
        <v-col cols="12" lg="8" md="10">
          <v-card
            elevation="8"
            rounded="xl"
            class="pa-6 mb-8 clean-card card-hover"
          >
            <div class="section-header mb-4">
              <div class="icon-container mr-3">
                <v-icon color="white" size="24">mdi-account-details</v-icon>
              </div>
              <span class="section-title">Self Assessment</span>
            </div>

            <v-divider class="mb-4 custom-divider" />

            <v-row>
              <v-col
                v-for="(detail, index) in interviewDetails"
                :key="index"
                cols="12"
                md="6"
                class="py-2"
              >
                <div class="detail-item">
                  <div class="detail-label">{{ detail.label }}</div>
                  <div class="detail-value">{{ detail.value }}</div>
                </div>
              </v-col>
            </v-row>
          </v-card>

          <v-card
            elevation="8"
            rounded="xl"
            class="pa-6 mb-8 blurred-card card-hover"
          >
            <div class="section-header mb-4">
              <div class="icon-container mr-3">
                <v-icon color="white" size="24">mdi-note-text-outline</v-icon>
              </div>
              <span class="section-title">Evaluation Summary</span>
            </div>

            <v-divider class="mb-4 custom-divider" />

            <div class="evaluation-content">
              <div class="overall-score-section mb-6">
                <div class="score-header">
                  <span class="text-subtitle-1 font-weight-bold"
                    >Overall Score</span
                  >
                  <v-chip
                    class="score-chip"
                    color="blue-darken-2"
                    text-color="white"
                  >
                    {{ report.overallScore }}
                  </v-chip>
                </div>

                <v-progress-linear
                  :model-value="parseFloat(report.overallScore)"
                  height="14"
                  rounded
                  class="mt-3 score-progress"
                  color="blue-darken-2"
                  bg-color="blue-lighten-4"
                >
                  <template v-slot:default="{ value }">
                    <strong>{{ Math.ceil(value) }}%</strong>
                  </template>
                </v-progress-linear>
              </div>

              <div class="interpretation-section mb-6">
                <div class="interpretation-header">
                  <v-icon color="blue-darken-2" class="mr-2"
                    >mdi-comment-text-outline</v-icon
                  >
                  <span class="font-weight-bold text-subtitle-2"
                    >Overall Interpretation</span
                  >
                </div>
                <v-card
                  class="interpretation-card pa-4 mt-2"
                  elevation="2"
                  rounded="lg"
                >
                  <p class="interpretation-text">
                    {{ report.overallInterpretation }}
                  </p>
                </v-card>
              </div>

              <v-divider class="my-4 custom-divider" />

              <div class="parameters-section">
                <div class="parameters-header mb-4">
                  <v-icon color="blue-darken-2" class="mr-2"
                    >mdi-chart-bar</v-icon
                  >
                  <span class="font-weight-bold text-subtitle-2"
                    >Evaluation Parameters</span
                  >
                </div>

                <v-row>
                  <v-col
                    v-for="(item, i) in report.parameters"
                    :key="i"
                    cols="12"
                    class="mb-4"
                  >
                    <v-card
                      class="parameter-card pa-4"
                      elevation="2"
                      rounded="lg"
                    >
                      <div class="parameter-header mb-3">
                        <div class="parameter-title">
                          <span class="font-weight-bold">{{
                            item.parameter
                          }}</span>
                          <v-chip
                            class="ml-2"
                            color="green-darken-2"
                            size="small"
                            text-color="white"
                          >
                            {{ item.score }}
                          </v-chip>
                        </div>
                      </div>

                      <v-progress-linear
                        :model-value="parseFloat(item.score)"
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
                        {{ item.notes }}
                      </div>
                    </v-card>
                  </v-col>
                </v-row>
              </div>
            </div>
          </v-card>

          <v-card
            elevation="8"
            rounded="xl"
            class="pa-6 blurred-card card-hover"
          >
            <div class="section-header mb-4">
              <div class="icon-container mr-3">
                <v-icon color="white" size="24">mdi-text-box-outline</v-icon>
              </div>
              <span class="section-title">Interview Transcript</span>
            </div>

            <v-divider class="mb-4 custom-divider" />

            <div class="transcript-container">
              <div
                v-for="(item, index) in interviewConversation"
                :key="index"
                class="mb-4"
              >
                <v-card
                  elevation="3"
                  rounded="lg"
                  class="pa-4 transcript-msg"
                  :class="item.role === 'Me' ? 'me-msg' : 'interviewer-msg'"
                >
                  <div class="d-flex align-center mb-2">
                    <v-avatar
                      size="36"
                      class="mr-3 text-white avatar-glow"
                      :color="
                        item.role === 'Me' ? 'blue-darken-2' : 'green-darken-2'
                      "
                    >
                      {{ item.role.charAt(0) }}
                    </v-avatar>
                    <div>
                      <strong class="role-name">{{ item.role }}</strong>
                      <div class="role-time text-caption text-medium-emphasis">
                        {{ formatTime(index) }}
                      </div>
                    </div>
                  </div>

                  <div class="message-content ml-10">
                    {{ item.message }}
                  </div>
                </v-card>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeTab: 1,
      interviewDetails: [
        { label: "Name", value: "Tejaswi Sagar" },
        { label: "Interview Code", value: "Mobil80_001" },
        // { label: "Job Title", value: "Software Engineer" },
        { label: "Session Started", value: "11:00am" },
        { label: "Session Ended", value: "12:30pm" },
      ],
      interviewConversation: [
        { role: "Interviewer", message: "Can you explain what Vue.js is?" },
        {
          role: "Me",
          message:
            "Vue.js is a progressive JavaScript framework used to build user interfaces efficiently.",
        },
        { role: "Interviewer", message: "What are Vue directives?" },
        {
          role: "Me",
          message:
            "They are special attributes that extend HTML functionality in Vue templates.",
        },
      ],
      report: {
        overallScore: "2.6 / 10",
        overallInterpretation:
          "The candidate provided basic answers with limited elaboration. Responses were brief and lacked examples.",
        parameters: [
          {
            parameter: "Communication Skills",
            score: "3 / 10",
            notes:
              "The candidate gave minimal responses and lacked flow in communication.",
          },
          {
            parameter: "Relevant Experience",
            score: "2 / 10",
            notes:
              "Did not discuss relevant HR experience, only mentioned front-end development role.",
          },
          {
            parameter: "Confidence",
            score: "3.5 / 10",
            notes: "Moderate confidence; spoke politely but hesitated.",
          },
          {
            parameter: "Relevance to Question",
            score: "2.5 / 10",
            notes: "Answers were loosely connected and lacked examples.",
          },
          {
            parameter: "Engagement",
            score: "2 / 10",
            notes: "Low participation; seemed hesitant.",
          },
        ],
      },
    };
  },
  methods: {
    formatTime(index) {
      const baseTime = new Date();
      baseTime.setHours(11, 0, 0);
      baseTime.setMinutes(baseTime.getMinutes() + index * 5);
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

.clean-card,
.blurred-card {
  background: white !important;
  border: 1px solid #e8e8e8;
  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.08) !important;
  transition: all 0.3s ease;
}

.card-hover:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12) !important;
}

.blurred-card {
  filter: blur(3px);
  opacity: 0.65;
  pointer-events: none;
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

.detail-item {
  padding: 8px 0;
}

.detail-label {
  font-size: 0.85rem;
  color: #666;
  font-weight: 500;
  margin-bottom: 4px;
}

.detail-value {
  font-size: 1.05rem;
  color: #333;
  font-weight: 600;
}

.evaluation-content {
  color: #333;
}

.overall-score-section {
  padding: 16px;
  border-radius: 12px;
  background: linear-gradient(to right, #f8fbff, #f0f7ff);
  border: 1px solid #e1f0ff;
}

.score-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.score-chip {
  font-weight: bold;
  font-size: 0.9rem;
}

.score-progress {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.interpretation-header {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.interpretation-card {
  background: #f8fbff;
  border-left: 4px solid #42a5f5;
}

.interpretation-text {
  margin: 0;
  line-height: 1.6;
}

.parameters-header {
  display: flex;
  align-items: center;
}

.parameter-card {
  transition: all 0.3s ease;
  border-top: 3px solid transparent;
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

.clean-card,
.blurred-card {
  animation: fadeInUp 0.5s ease forwards;
}

.clean-card {
  animation-delay: 0.1s;
}

.blurred-card:nth-of-type(1) {
  animation-delay: 0.2s;
}

.blurred-card:nth-of-type(2) {
  animation-delay: 0.3s;
}
</style>

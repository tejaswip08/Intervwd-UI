<template>
  <div class="pa-6 main-bg fill-screen">
    <v-container fluid class="h-100">
      <v-row align="stretch" justify="center" class="h-100 gap-6">
        <v-col cols="12" lg="5" md="6" sm="12" class="h-100">
          <v-card
            elevation="8"
            rounded="xl"
            class="pa-6 fill-height dark-card d-flex flex-column"
          >
            <!-- <div class="section-header mb-4">
              <v-icon color="blue-lighten-3" size="24" class="mr-2"
                >mdi-note-text-outline</v-icon
              >
              <span>Notes / Summary</span>
            </div> -->

            <div class="mb-5">
              <v-btn
                size="small"
                rounded="xl"
                class="mx-1 font-weight-medium"
                :variant="activeTab === 1 ? 'flat' : 'outlined'"
                color="blue-lighten-3"
                @click="activeTab = 1"
              >
                Evaluation
              </v-btn>
              <v-btn
                size="small"
                rounded="xl"
                class="mx-1 font-weight-medium"
                :variant="activeTab === 2 ? 'flat' : 'outlined'"
                color="blue-lighten-3"
                @click="activeTab = 2"
              >
                Improvements
              </v-btn>
            </div>
            <v-divider class="mb-4 bright-divider" />
            <div class="flex-grow-1 overflow-y-auto pr-3 custom-scroll">
              <div v-if="activeTab === 1" class="font-3 text-grey-lighten-3">
                <div
                  class="text-subtitle-1 font-weight-bold mb-3 text-blue-lighten-3"
                >
                  Overall Score:
                  <span class="text-grey-lighten-2">{{
                    report.overallScore
                  }}</span>
                </div>

                <div
                  class="font-weight-bold text-subtitle-2 text-blue-lighten-3 mb-2"
                >
                  Overall Interpretation
                </div>
                <p class="text-grey-lighten-3 mb-4">
                  {{ report.overallInterpretation }}
                </p>

                <v-divider class="my-4 bright-divider" />

                <v-row>
                  <v-col
                    v-for="(item, i) in report.parameters"
                    :key="i"
                    cols="12"
                    class="mb-3 parameter-card py-2 px-3"
                  >
                    <div class="font-weight-bold text-blue-lighten-2">
                      {{ item.parameter }} —
                      <span class="text-grey-lighten-2">{{ item.score }}</span>
                    </div>
                    <div class="text-grey-lighten-3">{{ item.notes }}</div>
                  </v-col>
                </v-row>
              </div>
              <div
                v-else-if="activeTab === 2"
                class="text-center py-10 text-grey-lighten-2"
              >
                <em>Additional insights coming soon...</em>
              </div>
            </div>
          </v-card>
        </v-col>
        <v-col cols="12" lg="6" md="6" sm="12" class="h-100">
          <v-card
            elevation="8"
            rounded="xl"
            class="pa-6 fill-height dark-card d-flex flex-column"
          >
            <div class="section-header mb-4">
              <v-icon color="blue-lighten-3" size="24" class="mr-2"
                >mdi-account-details-outline</v-icon
              >
              <span>Interview Details</span>
            </div>

            <v-divider class="mb-4 bright-divider" />
            <v-row class="mb-6">
              <v-col
                v-for="(detail, index) in interviewDetails"
                :key="index"
                cols="12"
                md="6"
                class="py-1"
              >
                <div class="font-3">
                  <strong class="text-blue-lighten-2"
                    >{{ detail.label }}:</strong
                  >
                  <span class="ml-1 text-grey-lighten-3">{{
                    detail.value
                  }}</span>
                </div>
              </v-col>
            </v-row>
            <div class="section-header mb-3">
              <v-icon color="blue-lighten-3" size="24" class="mr-2"
                >mdi-text-box-outline</v-icon
              >
              <span>Transcript</span>
            </div>

            <v-divider class="mb-4 bright-divider" />

            <div class="flex-grow-1 overflow-y-auto pr-3 custom-scroll">
              <v-scroll-y-transition group>
                <div
                  v-for="(item, index) in interviewConversation"
                  :key="index"
                  class="mb-4"
                >
                  <v-card
                    elevation="2"
                    :class="[
                      'pa-4 rounded-xl border-left',
                      item.role === 'Me' ? 'Me-card' : 'interviewer-card',
                    ]"
                  >
                    <div class="d-flex align-center mb-2">
                      <v-avatar
                        :color="
                          item.role === 'Me'
                            ? 'blue-darken-3'
                            : 'green-darken-3'
                        "
                        size="36"
                        class="mr-2 text-white"
                      >
                        {{ item.role.charAt(0) }}
                      </v-avatar>

                      <strong
                        :class="[
                          'font-3',
                          item.role === 'Me'
                            ? 'text-blue-lighten-2'
                            : 'text-green-lighten-2',
                        ]"
                      >
                        {{ item.role }}
                      </strong>
                    </div>

                    <div class="ml-8 font-3 text-grey-lighten-3">
                      {{ item.message }}
                    </div>
                  </v-card>
                </div>
              </v-scroll-y-transition>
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
        { label: "Company Name", value: "Mobil80" },
        { label: "Interview Code", value: "Mobil80_001" },
        { label: "Job Title", value: "Software Engineer" },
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
          "The Me provided basic answers with limited elaboration. Responses were brief and lacked examples.",
        parameters: [
          {
            parameter: "Communication Skills",
            score: "3 / 10",
            notes:
              "The Me gave minimal responses and lacked flow in communication.",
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
            notes:
              "Moderate confidence; spoke politely but hesitated during explanations.",
          },
          {
            parameter: "Relevance to Question",
            score: "2.5 / 10",
            notes:
              "Answers were loosely connected to questions and lacked examples.",
          },
          {
            parameter: "Engagement",
            score: "2 / 10",
            notes:
              "Low participation; seemed uncertain or hesitant during follow-ups.",
          },
        ],
      },
    };
  },
};
</script>

<style scoped>
.main-bg {
  background: linear-gradient(to right, #e3f2fd, #e8f5e9);
}

.dark-card {
  background: linear-gradient(
    180deg,
    rgba(20, 20, 20, 0.96),
    rgba(35, 35, 35, 0.9)
  );
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.6);
  color: #e0e0e0;
}

.section-header {
  display: flex;
  align-items: center;
  font-weight: 600;
  font-size: 1.2rem;
  color: #90caf9;
  letter-spacing: 0.5px;
}

.bright-divider {
  border-color: rgba(255, 255, 255, 0.3) !important;
  background-color: rgba(255, 255, 255, 0.3) !important;
  height: 1px;
}

.Me-card {
  background: rgba(33, 33, 33, 0.8);
  border-left: 4px solid #64b5f6;
  transition: 0.3s;
}
.interviewer-card {
  background: rgba(48, 48, 48, 0.8);
  border-left: 4px solid #81c784;
  transition: 0.3s;
}
.Me-card:hover,
.interviewer-card:hover {
  transform: translateY(-2px);
}

.parameter-card {
  background: rgba(40, 40, 40, 0.7);
  border-radius: 10px;
  transition: 0.3s;
}
.parameter-card:hover {
  background: rgba(55, 55, 55, 0.9);
}

.custom-scroll {
  overflow-y: auto !important;
  max-height: 100%;
}
.custom-scroll::-webkit-scrollbar {
  width: 8px;
}
.custom-scroll::-webkit-scrollbar-thumb {
  background-color: rgba(100, 149, 237, 0.4);
  border-radius: 10px;
}
.custom-scroll::-webkit-scrollbar-thumb:hover {
  background-color: rgba(100, 149, 237, 0.7);
}

.font-3 {
  font-size: 1rem;
  line-height: 1.6;
}
.fill-screen {
  height: 100vh;
  width: 100vw;
  overflow: hidden;
}
.fill-height {
  height: 100%;
}
</style>

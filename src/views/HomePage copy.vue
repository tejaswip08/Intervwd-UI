<template>
  <div class="ma-3">
    <!-- <div class="font-1">Interview Details</div> -->
    <div class="mt-5">
      <v-row align="center">
        <v-col cols="12" lg="6" md="6" sm="12">
          <div style="border: 1px solid grey; border-style: solid" class="pa-5">
            <div class="font-2 mb-2">Interview Details</div>
            <div class="ml-4 pt-3 pb-3">
              <v-row>
                <v-col cols="12" lg="6" md="6" sm="12" class="pa-0">
                  <span class="font-3"
                    ><strong class="text-blue">Company Name: </strong
                    >{{ `Mobil80` }}</span
                  >
                </v-col>
                <v-col cols="12" lg="6" md="6" sm="12" class="pa-0">
                  <span class="font-3"
                    ><strong class="text-blue">Interview Code: </strong
                    >{{ `Mobil80_001` }}</span
                  >
                </v-col>
                <v-col cols="12" lg="6" md="6" sm="12" class="pa-0">
                  <span class="font-3"
                    ><strong class="text-blue">Job Title: </strong
                    >{{ `Software Engineer` }}</span
                  >
                </v-col>
                <v-col cols="12" lg="6" md="6" sm="12" class="pa-0">
                  <span class="font-3"
                    ><strong class="text-blue">Session Started: </strong
                    >{{ `11:00am` }}</span
                  >
                </v-col>
                <v-col cols="12" lg="6" md="6" sm="12" class="pa-0">
                  <span class="font-3"
                    ><strong class="text-blue">Session Ended: </strong
                    >{{ `12:30pm` }}</span
                  >
                </v-col>
              </v-row>
            </div>
            <div class="mt-3 mb-3">
              <v-divider />
            </div>
            <div>
              <div class="font-2 mb-2">Transcript</div>
              <div
                v-for="(item, index) in interviewConversation"
                :key="index"
                class="ml-4 mb-3"
              >
                <div
                  style="background-color: #e8f5e9; border-radius: 20px"
                  class="pa-5"
                >
                  <span class="font-3">
                    <strong class="text-blue">{{ item.role }}</strong>
                  </span>
                  <p class="ml-4 font-3">{{ item.message }}</p>
                </div>
              </div>
            </div>
          </div>
        </v-col>
        <v-col cols="12" lg="6" md="6" sm="12">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam suscipit
          corporis enim voluptatem officia? Sapiente quis atque neque doloremque
          natus unde ipsa est soluta, temporibus sequi odio dolore dignissimos
          veritatis tempora sit quae corporis dicta dolorem eum magnam quia
          dolores saepe dolor magni. Ducimus fugiat dolorum alias vero tempore
          fuga!
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    interviewConversation: [
      {
        role: "INTERVIEWER",
        message:
          "Hello teripillidivya, thank you for joining today. I'll be conducting your interview for the Accounts Executive role at Mobil80 Solutions and Services Pvt Ltd. Shall we begin?",
      },
      {
        role: "CANDIDATE",
        message: "yes",
      },
      {
        role: "INTERVIEWER",
        message:
          "To get started, could you briefly introduce yourself and share your current role or experience?",
      },
      {
        role: "CANDIDATE",
        message: "okay thank you very much for giving this opportunity",
      },
      {
        role: "INTERVIEWER",
        message:
          "Thank you for sharing. Let's dive into the skills we need for the role. Starting with GST compliance management, can you describe a situation where you had to ensure compliance with GST regulations in your previous role?",
      },
      {
        role: "CANDIDATE",
        message: "okay",
      },
      {
        role: "INTERVIEWER",
        message:
          "Let's start with GST compliance management. Can you describe a situation where you had to ensure compliance with GST regulations in your previous role?",
      },
      {
        role: "CANDIDATE",
        message: "please ask again",
      },
      {
        role: "INTERVIEWER",
        message:
          "Certainly. Can you describe a situation where you had to ensure compliance with GST regulations in your previous role?",
      },
      {
        role: "CANDIDATE",
        message: "okay thank you for giving this opportunity and",
      },
      {
        role: "INTERVIEWER",
        message:
          "No problem, let's proceed. Can you describe a situation where you had to ensure compliance with GST regulations in your previous role?",
      },
      {
        role: "CANDIDATE",
        message:
          "okay can you can you read the this question is usually asked in interview",
      },
      {
        role: "INTERVIEWER",
        message:
          "I understand you're familiar with common interview questions. Let's focus on your experience. Can you describe a situation where you had to ensure compliance with GST regulations in your previous role?",
      },
    ],
  }),
};
</script>

<style>
.font-1 {
  font-size: 20px !important;
  font-weight: 700;
}

.font-2 {
  font-size: 18px !important;
  font-weight: 600;
}

.font-3 {
  font-size: 15px !important;
  /* font-weight: 600; */
}
</style>

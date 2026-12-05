<h1>
The Spiral of Silence Revisited:<br>
<sub>How Opinion Distribution, Human-AI Opinion Sources, and Machine Heuristics Shape Willingness to Express Opinions</sub><br>
</h1>
This study was conducted as a group project for COMM 506 at The Pennsylvania State University in Fall 2026.<br><br>

**Research Team:** Jay Lee (Ph.D. Candidate in Communication), Nan Peng (Ph.D. Candidate in Communication), and Haeseon (Everly) Do (Master's Student in Informatics).

## My Contributions

- Research conceptualization: Reviewed prior research and contributed to refining the research questions and hypotheses.
- Experimental stimuli: Took primary responsibility for designing and developing all six versions of the online polling website.
- Study implementation: Implemented the experimental procedure in Qualtrics.
- Data interpretation: Contributed to examining the collected data and interpreting the results.
- Manuscript preparation: Wrote the abstract, extended abstract, and methods sections, identified potential limitations of the experimental stimuli, and contributed to refining the manuscript.

This repository contains the experimental stimuli for the study: an online polling website shown in six versions, built with plain HTML, CSS, and JavaScript and deployed on Vercel.

## Introduction

The spiral of silence theory suggests that fear of social isolation discourages individuals from expressing their opinions when they perceive themselves to be in the minority. As AI becomes a common source of information and opinions, individuals may increasingly encounter majority and minority opinions through multi-agent systems. However, it remains unclear whether individuals respond to AI-generated majority opinions in the same way they respond to those expressed by other humans.

<p align="center">
  <img src="docs/figures/source_human.jpg" alt="A crowd of human figures, each in a different color" width="380">
  &nbsp;&nbsp;
  <img src="docs/figures/source_ai.jpg" alt="A crowd of faceless AI figures, each in a different color" width="380">
</p>
<p align="center"></p>

Drawing on the spiral of silence theory and the machine heuristic, this study examines how opinion distribution, opinion source, and prior beliefs in the positive machine heuristic (PMH) shape willingness to express opinions on a controversial social issue.

## Research questions and hypotheses

All hypotheses and research questions control for participants' demographics, trait fear of isolation, issue involvement, attitudes towards AI, attitudes about the issue, and prior perceived opinion climate.

- **H1 (spiral of silence).** Compared with no majority, exposure to an opposing majority reduces perceived support for one's opinion, increases state fear of isolation, and decreases willingness to express opinions, with perceived opinion climate and state fear of isolation sequentially mediating the effect.
- **RQ1 (opinion source).** Does opinion source (AI vs. human) moderate the effects of opinion distribution on perceived opinion climate, state fear of isolation, and willingness to express opinions?
- **H2 (positive machine heuristic).** When the opinion source is AI, stronger prior beliefs in PMH are expected to amplify the effects of an opposing majority on perceived opinion support and willingness to express opinions, with perceived opinion climate and state fear of isolation serving as sequential mediators.

<details>
<summary>Full wording</summary>

**H1:** For situations where people view an online poll website, controlling for participants' demographics, self-reported trait fear of isolation, issue involvement, attitudes towards AI, attitudes about the issue, and their prior perceived opinion climate, participants exposed to an opposing majority opinion, compared to participants exposed to no majority opinion, (a) self-report lower levels of perceived opinion climate, (b) self-report higher levels of state fear of isolation, (c) self-report lower levels of willingness to express opinions, and (d) self-reported perceived opinion climate and fear of isolation will sequentially mediate the effect of the opposing majority opinion on willingness to express opinions.

**H2:** For situations where people view an online poll website, controlling for participants' demographics, self-reported trait fear of isolation, issue involvement, attitudes towards AI, attitudes about the issue, and their prior perceived opinion climate, prior beliefs in PMH will moderate the moderating-mediating effects of the source of the majority opinion. More specifically, when participants are exposed to an opposing majority opinion, and when the source is AI, individuals who self-reported high levels of prior beliefs in PMH will report (a) lower levels of self-reported perceived opinion climate, and (b) report lower levels of self-reported willingness to express opinions, sequentially mediated by the self-reported lower perceived opinion climate and higher levels of self-reported fear of isolation.

**RQ1:** For situations where people view an online poll website, controlling for participants' demographics, self-reported trait fear of isolation, issue involvement, attitudes towards AI, attitudes about the issue, and their prior perceived opinion climate, how will the source of the majority opinion (AI vs. Human) moderate the effects between opinion distribution (opposing majority vs. no majority) on (a) participants' self-reported perceived opinion climate, (b) self-reported state fear of isolation, and (c) self-reported willingness to express opinions?

</details>

<p align="center"><img src="docs/figures/model.png" alt="Theoretical model linking opinion distribution, opinion source, PMH, perceived opinion climate, fear of isolation, and willingness to express opinion" width="800"></p>
<p align="center"><sub>Theoretical model</sub></p>

## Method

This study used a 2 (opinion distribution: opposing majority vs. no majority) × 2 (opinion source: AI vs. human) between-subjects online experiment. A total of 81 participants were recruited through CloudResearch and randomly assigned to one of four experimental conditions. After exclusions, 70 participants were included in the final analysis (age: M = 46.3, SD = 13.2; 25 men, 44 women, and 1 participant who preferred not to disclose their gender). Table 1 presents the distribution of participants across experimental conditions by their stance on abortion.

**Table 1. Participant Distribution Across Experimental Conditions**

| Abortion stance | No majority (AI) | No majority (Human) | Opposing majority (AI) | Opposing majority (Human) |  Total |
| --------------- | ---------------: | ------------------: | ---------------------: | ------------------------: | -----: |
| Pro-choice      |               11 |                  13 |                     12 |                        12 |     48 |
| Pro-life        |                8 |                   7 |                      3 |                         4 |     22 |
| **Total**       |           **19** |              **20** |                 **15** |                    **16** | **70** |

We developed an online polling website featuring poll results and comments on early-stage abortion, with the distribution of opinions tailored to participants' existing positions on the issue. Participants completed a questionnaire assessing their prior attitudes and beliefs about AI before viewing the website. After exposure to the stimulus, participants completed manipulation checks and measures of perceived opinion climate, state fear of isolation, and willingness to express their opinions.

### Stimuli

Every version shows the same post ("What do you all think about abortion?"), a closed poll, and six comments. Only the cues below change between conditions.

| Manipulation             | How it appears on the page                                                                                                                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Opinion distribution** | _Opposing majority:_ the poll is about 2.2K to 503 against the participant's position, and five of the six comments oppose it. _No majority:_ the poll is split 1.3K to 1.3K, and the comments alternate three and three. |
| **Opinion source**       | _AI:_ robot avatars, names like `Agent1`, and a small language model name (e.g., Gemma 3 4B) next to each name, shuffled on every page load. _Human:_ person avatars and names like `User1`, with no model name.          |

Comment positions, timestamps, and like counts were held constant across versions to minimize potential confounding effects. In the opposing-majority condition, the single minority comment was positioned in the middle of the thread.

<p align="center"><img src="docs/figures/Figure01.png" alt="AI and human versions of the poll website with a pro-life majority" width="800"></p>

_Figure 1._ Examples of the online polling website in the (a) AI-source and (b) human-source conditions with a pro-life majority.

<p align="center"><img src="docs/figures/Figure02.png" alt="No-majority and opposing-majority versions of the poll website" width="800"></p>

_Figure 2._ Examples of the online polling website in the (a) no-majority and (b) opposing-majority conditions, with a pro-choice majority in the latter.

### Measures and analysis

- **Before exposure:** demographics, attitudes towards AI, trait fear of isolation, prior beliefs in PMH (and negative machine heuristic, exploratory), stance on abortion, issue importance, and prior perceived opinion climate.
- **After exposure:** manipulation checks (platform type and majority opinion), perceived opinion climate (platform users and Americans), state fear of isolation, willingness to express opinions in three settings (offline gathering, identifiable SNS, anonymous SNS), and a suspicion check.
- **Analysis:** data cleaning and confirmatory factor analysis in JMP Student Edition 19; hypotheses tested with a custom model in the PROCESS macro 5.1 for IBM SPSS 31.

## Results

The proposed hypotheses were tested using a custom model in the PROCESS macro. Contrary to the predictions of the spiral of silence theory, participants in the AI-source condition reported greater willingness to express their opinions when exposed to an opposing majority than when exposed to no majority. This difference was not statistically significant (_p_ = .07), nor were the proposed mediating and moderating effects. The corresponding difference in the human-source condition was also not statistically significant (_p_ = .80). An exploratory chi-square analysis showed that participants in the opposing-majority condition were significantly more likely to correctly identify the opinion source than those in the no-majority condition (_p_ = .020).

<p align="center"><img src="docs/figures/Figure03.png" alt="Predicted willingness to express opinions by opinion distribution and opinion source" width="600"></p>

_Figure 3._ Participants' willingness to express opinions by opinion distribution and opinion source.

_Note._ Points are predicted values, and error bars are 95% confidence intervals.

## Discussion

This study examined how opinion distribution and opinion source shape willingness to express opinions in AI and human opinion environments. While the proposed hypotheses were not supported, the observed pattern of opinion expression in the AI-source condition was contrary to the predictions of the spiral of silence theory. Participants exposed to an opposing AI majority reported greater willingness to express their opinions, although this difference was not statistically significant.One possible explanation is that exposure to opposing opinions may have triggered psychological reactance or strengthened participants' identification with others who share their views. Furthermore, the exploratory findings suggest that opinion distribution may influence how individuals identify opinion sources.

Future research could examine whether psychological reactance and group identification account for willingness to express opinions in response to AI-generated majority opinions. This study contributes to examining the boundary conditions of the spiral of silence theory and may inform the design of multi-agent systems that address controversial social issues.

## Limitations

- **Sample.** A small convenience sample (N = 70). This study was conducted as part of a course project. An IRB application was submitted, but approval had not been granted at the time of data collection.
- **Measurement.** The wording of the perceived opinion climate items may have led to different interpretations of the questions. A two-wave design may also help mitigate potential anchoring effects from participants' pre-exposure estimates.
- **Argument strength.** Differences in argument strength across comments may have influenced participants' responses to the stimuli. Future studies could pretest the comments to assess their perceived argument strength.
- **Interactivity.** Participants viewed a static discussion thread. An interactive group chat may improve the ecological validity of the experimental setting.
- **AI source cues.** More prominent AI source cues may improve source identification. However, the use of recognizable AI brands may introduce confounding effects related to participants' prior preferences for specific models.
- **Topic.** Although abortion has been examined in previous spiral of silence research, future studies could pretest multiple controversial topics to assess their perceived sensitivity before selecting a topic for the experimental stimuli.

## Running the stimuli

Requires Node.js 18 or later.

```sh
npm install
npm start            # serves the folder at http://localhost:3000
```

| Page                                 | Source     | Opinion distribution     |
| ------------------------------------ | ---------- | ------------------------ |
| `humanA.html` / `aiA.html`           | Human / AI | Pro-life majority        |
| `humanB.html` / `aiB.html`           | Human / AI | Pro-choice majority      |
| `human-split.html` / `ai-split.html` | Human / AI | No majority (even split) |

Participants saw the majority that opposed their own stance, so pro-choice participants in the opposing-majority condition saw version A, and pro-life participants saw version B.

- `js/feedConfig.js` holds all stimulus content: the post, poll counts, comment texts and order, and the AI model names.
- `js/feed.js` renders the page. `js/commentStore.js` keeps comments in the browser's localStorage only.
- `vercel.json` maps short participant-facing paths to each version so condition names do not appear in the URL.

## References

- Ackerman, J. M., Shapiro, J. R., Neuberg, S. L., Kenrick, D. T., Becker, D. V., Griskevicius, V., Maner, J. K., & Schaller, M. (2006). They all look the same to me (unless they're angry): From out-group homogeneity to out-group heterogeneity. _Psychological Science, 17_(10), 836–840. https://doi.org/10.1111/j.1467-9280.2006.01790.x
- Glynn, C. J., Hayes, A. F., & Shanahan, J. (1997). Perceived support for one's opinions and willingness to speak out: A meta-analysis of survey studies on the "spiral of silence." _Public Opinion Quarterly, 61_(3), 452–463. https://doi.org/10.1086/297808
- Haug, M., Maier, C., Gewald, H., & Weitzel, T. (2025). Supporting opinions to fit in: A spiral of silence-theoretic explanation for establishing echo chambers and filter bubbles on social media. _Internet Research, 35_(7), 30–51. https://doi.org/10.1108/INTR-03-2024-0413
- Kushin, M. J., Yamamoto, M., & Dalisay, F. (2019). Societal majority, Facebook, and the spiral of silence in the 2016 US presidential election. _Social Media + Society, 5_(2). https://doi.org/10.1177/2056305119855139
- Matthes, J., Knoll, J., & von Sikorski, C. (2018). The "spiral of silence" revisited: A meta-analysis on the relationship between perceptions of opinion support and political opinion expression. _Communication Research, 45_(1), 3–33. https://doi.org/10.1177/0093650217745429
- Molina, M. D., & Sundar, S. S. (2022). When AI moderates online content: Effects of human collaboration and interactive transparency on user trust. _Journal of Computer-Mediated Communication, 27_(4), Article zmac010. https://doi.org/10.1093/jcmc/zmac010
- Nass, C., Steuer, J., & Tauber, E. R. (1994). Computers are social actors. In _Proceedings of the SIGCHI Conference on Human Factors in Computing Systems_ (pp. 72–78). ACM. https://doi.org/10.1145/191666.191703
- Noelle-Neumann, E. (1974). The spiral of silence: A theory of public opinion. _Journal of Communication, 24_(2), 43–51. https://doi.org/10.1111/j.1460-2466.1974.tb00367.x
- Salmon, C. T., & Neuwirth, K. (1990). Perceptions of opinion "climates" and willingness to discuss the issue of abortion. _Journalism Quarterly, 67_(3), 567–577. https://doi.org/10.1177/107769909006700312
- Schweitzer, S., Dobson, K. S., & Waytz, A. (2024). Political bot bias in the perception of online discourse. _Social Psychological and Personality Science, 15_(2), 234–244. https://doi.org/10.1177/19485506231156020
- Song, T., Tan, Y., Zhu, Z., Feng, Y., & Lee, Y.-C. (2025). Multi-agents are social groups: Investigating social influence of multiple agents in human-agent interactions. _Proceedings of the ACM on Human-Computer Interaction, 9_(7), 1–33. https://doi.org/10.1145/3757633
- Tsfati, Y., & Cappella, J. N. (2003). Do people watch what they do not trust? Exploring the association between news media skepticism and exposure. _Communication Research, 30_(5), 504–529. https://doi.org/10.1177/0093650203253371
- Yang, H., & Sundar, S. S. (2024). Machine heuristic: Concept explication and development of a measurement scale. _Journal of Computer-Mediated Communication, 29_(6), Article zmae019. https://doi.org/10.1093/jcmc/zmae019

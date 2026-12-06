import React from "react";
import { Document, Font, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { cv, profile } from "../data/profile";

// tsx compiles the CV generation script with the classic JSX runtime.
void React;

Font.register({
  family: "Nimbus Sans",
  fonts: [
    { src: "src/cv/fonts/NimbusSans-Regular.otf", fontWeight: "normal" },
    { src: "src/cv/fonts/NimbusSans-Bold.otf", fontWeight: "bold" },
  ],
});

const accent = "#9a762d";
const ink = "#17222a";
const soft = "#4a565c";
const faint = "#767d80";
const rule = "#b9b3a5";

const styles = StyleSheet.create({
  page: {
    paddingTop: 32,
    paddingRight: 34,
    paddingBottom: 28,
    paddingLeft: 34,
    backgroundColor: "#ffffff",
    color: ink,
    fontFamily: "Nimbus Sans",
    fontSize: 8.2,
    lineHeight: 1.3,
  },
  header: {
    marginBottom: 10,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: ink,
  },
  name: {
    fontFamily: "Nimbus Sans",
    fontWeight: "bold",
    fontSize: 24,
    letterSpacing: -0.3,
    lineHeight: 1,
  },
  headline: {
    marginTop: 5,
    color: soft,
    fontSize: 8.4,
  },
  contact: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 5,
    color: faint,
    fontSize: 7.4,
  },
  contactItem: {
    marginRight: 10,
  },
  section: {
    marginTop: 8,
  },
  sectionTitle: {
    marginBottom: 4,
    paddingBottom: 2,
    borderBottomWidth: 0.6,
    borderBottomColor: rule,
    color: accent,
    fontFamily: "Nimbus Sans",
    fontWeight: "bold",
    fontSize: 7.4,
    letterSpacing: 0,
    textTransform: "uppercase",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  entry: {
    marginBottom: 5,
  },
  entryTitle: {
    fontFamily: "Nimbus Sans",
    fontWeight: "bold",
    fontSize: 8.6,
  },
  entrySub: {
    color: soft,
    fontSize: 7.9,
  },
  entryMeta: {
    color: faint,
    fontSize: 7.2,
    textAlign: "right",
    marginLeft: 12,
    flexShrink: 0,
  },
  entryPlace: {
    color: faint,
    fontSize: 7.2,
  },
  bulletRow: {
    flexDirection: "row",
    marginTop: 2,
    paddingLeft: 1,
  },
  bullet: {
    width: 7,
    color: accent,
    fontSize: 7.4,
  },
  bulletText: {
    flex: 1,
    color: soft,
    fontSize: 7.55,
    lineHeight: 1.32,
  },
  summary: {
    color: soft,
    fontSize: 8.1,
    lineHeight: 1.38,
  },
  awardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 1.8,
    borderBottomWidth: 0.4,
    borderBottomColor: "#e3ded2",
  },
  awardTitle: {
    flex: 1,
    paddingRight: 10,
    fontSize: 7.8,
  },
  awardMeta: {
    color: faint,
    fontSize: 7.1,
    textAlign: "right",
  },
  skillRow: {
    flexDirection: "row",
    marginBottom: 2.4,
  },
  skillLabel: {
    width: 120,
    paddingRight: 8,
    color: ink,
    fontFamily: "Nimbus Sans",
    fontWeight: "bold",
    fontSize: 7.5,
  },
  skillText: {
    flex: 1,
    color: soft,
    fontSize: 7.6,
    lineHeight: 1.32,
  },
  facts: {
    flexDirection: "row",
    marginTop: 1,
  },
  factLabel: {
    width: 120,
    color: ink,
    fontFamily: "Nimbus Sans",
    fontWeight: "bold",
    fontSize: 7.5,
  },
  factText: {
    flex: 1,
    color: soft,
    fontSize: 7.6,
  },
  footer: {
    position: "absolute",
    bottom: 14,
    left: 34,
    right: 34,
    flexDirection: "row",
    justifyContent: "space-between",
    color: "#9b9d9b",
    fontSize: 6.3,
  },
});

function Bullet({ children }: { children: string }) {
  return (
    <View style={styles.bulletRow}>
      <Text style={styles.bullet}>•</Text>
      <Text style={styles.bulletText}>{children}</Text>
    </View>
  );
}

function SectionTitle({ children }: { children: string }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

export function CVDocument() {
  return (
    <Document
      title={`${profile.name} — Curriculum Vitae`}
      author={profile.name}
      subject="Curriculum Vitae"
      creator="Jiaqi Zhao"
      producer="Jiaqi Zhao portfolio"
      keywords="Business Information Technology, ecommerce, operations, backend, game development"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>Jiaqi Zhao</Text>
          <Text style={styles.headline}>
            Business Information Technology student · Founder, Quality Builds · Enschede, NL
          </Text>
          <View style={styles.contact}>
            <Text style={styles.contactItem}>{profile.email}</Text>
            <Text style={styles.contactItem}>{profile.phone}</Text>
            <Text style={styles.contactItem}>Enschede, Netherlands</Text>
            <Text style={styles.contactItem}>Singaporean</Text>
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle>Profile</SectionTitle>
          <Text style={styles.summary}>{cv.summary}</Text>
        </View>

        <View style={styles.section}>
          <SectionTitle>Education</SectionTitle>
          {cv.education.map((item) => (
            <View style={styles.entry} key={item.institution} wrap={false}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.entryTitle}>{item.institution}</Text>
                  <Text style={styles.entrySub}>{item.degree}</Text>
                </View>
                <View>
                  <Text style={styles.entryMeta}>{item.dates}</Text>
                  <Text style={styles.entryMeta}>{item.location}</Text>
                </View>
              </View>
              {item.details.map((detail) => (
                <Bullet key={detail}>{detail}</Bullet>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <SectionTitle>Experience</SectionTitle>
          {cv.experience.map((item) => (
            <View style={styles.entry} key={item.organisation} wrap={false}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.entryTitle}>
                    {item.title} — {item.organisation}
                  </Text>
                  <Text style={styles.entrySub}>{item.location}</Text>
                </View>
                <Text style={styles.entryMeta}>{item.dates}</Text>
              </View>
              {item.details.map((detail) => (
                <Bullet key={detail}>{detail}</Bullet>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <SectionTitle>Selected Projects</SectionTitle>
          {cv.projects.map((item) => (
            <View style={styles.entry} key={item.title} wrap={false}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.entryTitle}>{item.title}</Text>
                  <Text style={styles.entrySub}>{item.context}</Text>
                </View>
                <Text style={styles.entryMeta}>{item.dates}</Text>
              </View>
              {item.details.map((detail) => (
                <Bullet key={detail}>{detail}</Bullet>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <SectionTitle>Awards & Recognition</SectionTitle>
          {cv.awards.map((award) => (
            <View style={styles.awardRow} key={`${award.year}-${award.title}`} wrap={false}>
              <Text style={styles.awardTitle}>
                {award.title} — {award.issuer}
              </Text>
              <Text style={styles.awardMeta}>{award.year}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <SectionTitle>Skills</SectionTitle>
          {cv.skills.map((group) => (
            <View style={styles.skillRow} key={group.label}>
              <Text style={styles.skillLabel}>{group.label}</Text>
              <Text style={styles.skillText}>{group.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <SectionTitle>Additional</SectionTitle>
          <View style={styles.facts}>
            <Text style={styles.factLabel}>Languages</Text>
            <Text style={styles.factText}>{cv.languages}</Text>
          </View>
          <View style={styles.facts}>
            <Text style={styles.factLabel}>Interests</Text>
            <Text style={styles.factText}>{cv.interests}</Text>
          </View>
        </View>

        <View style={styles.footer} fixed>
          <Text>Jiaqi Zhao · Curriculum Vitae</Text>
          <Text>Updated December 2026 · Page 1 of 1</Text>
        </View>
      </Page>
    </Document>
  );
}

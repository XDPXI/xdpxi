import Header from "~/components/Header";
import Footer from "~/components/Footer";
import Title from "~/components/Title";
import Content from "~/components/Content";
import Section from "~/components/Section";

export default function OpenModV4() {
  return (
    <>
      <Header>XD's Open MC License v4</Header>

      <Content>
        <Section>
          <p>
            Last Updated: 2026-12-09
            <br />
            Version: 4
            <br />
            Download:{" "}
            <a href="http://cdn.xdpxi.net/xdpxi/license/mc-open/v4/LICENSE">
              LICENSE
            </a>{" "}
            or{" "}
            <a href="http://cdn.xdpxi.net/xdpxi/license/mc-open/v4/LICENSE.txt">
              LICENSE.txt
            </a>
            <br />
            Copyright: © 2024–2026 XDPXI. All rights reserved.
          </p>
        </Section>

        <Section>
          <p>
            This license governs your use of{" "}
            <span className="highlight-text">XDPXI's Minecraft Mods</span> (the
            "Mods"). By using these Mods, you agree to follow the terms outlined
            here. This is a legal agreement between you and{" "}
            <span className="highlight-text">XDPXI</span>. You are free to use
            these Mods in modpacks and to edit or fork them, but only under the
            conditions set out below. Using the Mods means you accept these
            terms in full.
          </p>
        </Section>

        <Section>
          <h2>Definitions</h2>
          <p>
            {" "}
            <span className="highlight-text">Mods:</span> The Minecraft mods or
            modifications to the game created and maintained by XDPXI.
            <br /> <span className="highlight-text">Fork:</span> Any derivative
            or modified version of the Mods, including clones, edits, or
            substantial reuse.
            <br /> <span className="highlight-text">
              Significant Portion:
            </span>{" "}
            An entire class, file, or code block large enough to reproduce a
            meaningful part of the Mods' functionality.
            <br /> <span className="highlight-text">Distribute:</span> To
            publish, upload, share, or otherwise make available to anyone other
            than yourself, in any form, including compiled form.
            <br /> <span className="highlight-text">JAR:</span> Any compiled
            Java archive of the Mods or of a Fork, whether modified or
            unmodified, including any copy that is repackaged, shaded, or
            bundled inside another archive.
            <br /> <span className="highlight-text">
              Corresponding Source:
            </span>{" "}
            The complete source code, assets, build scripts, and configuration
            needed to build the exact published version of a Fork, including all
            of your modifications.
            <br /> <span className="highlight-text">
              Official Channels:
            </span>{" "}
            The official project pages of the Mods on CurseForge or Modrinth.
            For a Fork, the Fork's own project page on CurseForge or Modrinth.
            <br /> <span className="highlight-text">You:</span> Any person or
            entity using the Mods.
          </p>
        </Section>

        <Section>
          <h2>1. Source Code and Modification Disclosure</h2>
          <p>If you Distribute a Fork, you must do all of the following:</p>
          <ul>
            <li>
              Publicly disclose the complete Corresponding Source of that Fork
              under this license. The Corresponding Source must include all of
              your modifications and everything needed to reproduce the
              published Fork.
            </li>
            <li>
              Make the Corresponding Source available to everyone, free of
              charge, with no login, request, or approval step. Make it
              available at the same time as the Fork. Keep it available for as
              long as the Fork is available.
            </li>
            <li>
              Link to the Corresponding Source from the Fork's download page and
              from its project description.
            </li>
            <li>
              Provide a changelog, or another clear and accessible description,
              of all modifications you made. It must state what you changed from
              the original Mods. Provide it with every Distributed version of
              the Fork, on the same page as the download.
            </li>
          </ul>
          <p>
            The Corresponding Source must match the published Fork. You may not
            satisfy this section by Distributing a modified build without its
            source, by publishing source that differs from the build, by
            obfuscating the source, by delaying publication, or by providing
            source only on request or to selected people. This section applies
            only when you Distribute a Fork. It does not require you to publish
            modifications that you keep private.
          </p>
        </Section>

        <Section>
          <h2>2. Distribution Restrictions</h2>
          <p>
            You may not reupload these Mods, or forks of these Mods, to hosting
            sites that do not offer compensation to authors or maintain adequate
            control over redistribution, such as{" "}
            <span className="highlight-text">PlanetMinecraft</span>.
            Unauthorized uploads may be treated as copyright infringement.
          </p>
          <p>
            You may not redistribute any JAR, whether modified or unmodified,
            except through the Official Channels or as permitted in Section 3.
            Modifying a JAR, or repackaging it, does not give you permission to
            redistribute it through any other channel. A JAR of a Fork may be
            Distributed only on the Fork's own project page on CurseForge or
            Modrinth, and only if you comply with Section 1.
          </p>
        </Section>

        <Section>
          <h2>3. Modpack Integrity</h2>
          <p>
            Do not override the JAR files of these Mods directly in modpacks.
            The Mods should always be downloaded from official sources, such as{" "}
            <span className="highlight-text">CurseForge or Modrinth</span>. This
            ensures users receive up-to-date and safe versions. You may include
            the unmodified Mods in a modpack only by reference to the official
            download, using the platform's modpack or dependency feature. Do not
            copy the JAR into your own archive.
          </p>
        </Section>

        <Section>
          <h2>4. Attribution, License Retention, and Versions</h2>
          <p>
            If you modify the Mods, you must keep the original copyright notice
            intact. You may not relicense, replace, or convert the Mods or any
            Fork to a different license. Forks must remain under{" "}
            <span className="highlight-text">"XD's Open MC License."</span>{" "}
            Prohibited licenses include the MIT License, "All Rights Reserved,"
            and XD's Closed MC License.
          </p>
          <p>
            You may upgrade the Mods or a Fork to a newer version of XD's Open
            MC License that XDPXI has officially published. For example, you may
            upgrade from XD's Open MC License v3 to v4. You may not downgrade to
            an older version. An upgrade does not permit you to switch to XD's
            Closed MC License or to any other license family. An upgrade may not
            remove, weaken, or avoid the requirements of the license you upgrade
            from, unless the newer official version explicitly allows it. Copies
            you received under an earlier version stay under that version until
            you choose to upgrade.
          </p>
        </Section>

        <Section>
          <h2>5. Code Reuse Guidelines</h2>
          <p>
            Using small parts of the Mods' code (like individual functions or
            build scripts) that fall short of a Significant Portion is allowed
            in other projects with different purposes. You may not use this
            permission for projects that directly compete with these Mods or
            copy their core features.
          </p>
        </Section>

        <Section>
          <h2>6. License Exceptions</h2>
          <p>
            Exceptions may be granted on a case-by-case basis. Contact the
            author directly if you need one.
          </p>
        </Section>

        <Section>
          <h2>7. Disclaimer of Warranty</h2>
          <p>
            The Mods are provided "as-is." The author makes no guarantees or
            warranties, and is not responsible for any issues, damages, or
            losses that may arise from using them. Use at your own risk.
          </p>
        </Section>

        <Section>
          <h2>8. Termination</h2>
          <p>
            If you break this license, your rights to use the Mods end
            immediately. After termination, you must stop distributing,
            modifying, or monetizing the Mods.
          </p>
        </Section>

        <Section>
          <h2>9. Governing Law and Jurisdiction</h2>
          <p>
            This license is governed by the laws of{" "}
            <span className="highlight-text">New South Wales, Australia</span>.
            Any disputes will be handled exclusively in the courts of New South
            Wales and is intended to be enforceable worldwide. Disputes will
            first attempt resolution under these laws, but the Author reserves
            the right to enforce copyright rights internationally.
          </p>
        </Section>

        <Section>
          <h2>10. DMCA & Global Enforcement</h2>
          <p>The author can enforce this license worldwide by:</p>
          <ul>
            <li>
              Sending <span className="highlight-text">DMCA</span> or equivalent
              takedown notices on hosting platforms
            </li>
            <li>Seeking removal of unauthorized forks or reuploads</li>
            <li>Taking legal action under copyright law</li>
          </ul>
        </Section>
      </Content>

      <Title>F A Q</Title>

      <Content>
        <Section>
          <h2 className="ncap">Can I use this in my modpacks?</h2>
          <p>
            Yes, of course! You can use these mods in your modpack without
            asking, as long as it's downloaded from the official{" "}
            <span className="highlight-text">Curseforge or Modrinth</span> link.
          </p>
        </Section>

        <Section>
          <h2 className="ncap">Can I fork (clone the code) this mod?</h2>
          <p>
            Yes, you don't need permission. If you Distribute your fork, you
            must publish its complete source code under this license and provide
            a changelog of your modifications. You may not relicense the
            software. You may not reupload the Mods or your fork's JAR outside
            the official CurseForge or Modrinth pages, and not to sites that
            don't offer compensation to authors or maintain adequate control
            over redistribution, such as PlanetMinecraft.
          </p>
        </Section>

        <Section>
          <h2 className="ncap">
            Can I use this as a separate dependency for my own mods?
          </h2>
          <p>
            You can compile against this mod and use it as a library, but you
            may not JAR it or bundle it with your mod. It should be marked as a
            dependency on{" "}
            <span className="highlight-text">Curseforge or Modrinth</span>.
          </p>
        </Section>

        <Section>
          <h2 className="ncap">Can I copy this bit of code I saw?</h2>
          <p>
            Yes! Just be respectful. You may copy small parts of this mod, such
            as individual functions or the build script, if used in another mod
            with different functionality. You may not copy a Significant Portion
            of the mod, or copy code from this mod to use in competing mods that
            serve a similar purpose.
          </p>
        </Section>
      </Content>

      <Footer />
    </>
  );
}

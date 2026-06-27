$source = @"
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;

public class LogoGenerator {
    private static Color Gold = ColorTranslator.FromHtml("#F59E0B");
    private static Color Navy = ColorTranslator.FromHtml("#111827");
    private static Color BlueLight = ColorTranslator.FromHtml("#1E3A8A");
    private static Color BlueDarkTheme = ColorTranslator.FromHtml("#60A5FA");
    private static Color TextLightTag = ColorTranslator.FromHtml("#1E3A8A");
    private static Color TextDarkTag = ColorTranslator.FromHtml("#9CA3AF");

    public static void RenderIcon(Graphics g, float x, float y, float size, bool isDarkTheme) {
        GraphicsState state = g.Save();
        g.TranslateTransform(x, y);
        float s = size / 100f;
        g.ScaleTransform(s, s);

        // Colors
        Color architraveColor = isDarkTheme ? BlueDarkTheme : BlueLight;
        Color pillarColor = isDarkTheme ? Color.White : Navy;
        Color centerLineColor = isDarkTheme ? Navy : Navy;

        // Brush/Pen
        Brush goldBrush = new SolidBrush(Gold);
        Brush architraveBrush = new SolidBrush(architraveColor);
        Brush pillarBrush = new SolidBrush(pillarColor);
        Pen centerPen = new Pen(centerLineColor, 1.5f);
        centerPen.StartCap = LineCap.Round;
        centerPen.EndCap = LineCap.Round;

        // Roof Path
        PointF[] roofPoints = new PointF[] {
            new PointF(50f, 14f),
            new PointF(88f, 44f),
            new PointF(80f, 50.5f),
            new PointF(50f, 26.5f),
            new PointF(20f, 50.5f),
            new PointF(12f, 44f)
        };
        g.FillPolygon(goldBrush, roofPoints);

        // Architrave (Round Rect)
        GraphicsPath archPath = GetRoundedRect(23f, 30f, 54f, 4.5f, 2f);
        g.FillPath(architraveBrush, archPath);

        // Pillars
        GraphicsPath leftPillar = GetRoundedRect(31f, 38f, 9f, 29f, 1.5f);
        GraphicsPath rightPillar = GetRoundedRect(60f, 38f, 9f, 29f, 1.5f);
        g.FillPath(pillarBrush, leftPillar);
        g.FillPath(pillarBrush, rightPillar);

        // Book Base (curves)
        GraphicsPath bookPath = new GraphicsPath();
        bookPath.StartFigure();
        // Top page curves
        bookPath.AddBezier(new PointF(50f, 70f), new PointF(46f, 68.7f), new PointF(34f, 64.7f), new PointF(22f, 70f));
        bookPath.AddLine(new PointF(22f, 70f), new PointF(22f, 74f));
        bookPath.AddBezier(new PointF(22f, 74f), new PointF(34f, 70f), new PointF(46f, 72.7f), new PointF(50f, 74f));
        
        bookPath.AddBezier(new PointF(50f, 74f), new PointF(54f, 72.7f), new PointF(66f, 70f), new PointF(78f, 74f));
        bookPath.AddLine(new PointF(78f, 74f), new PointF(78f, 70f));
        bookPath.AddBezier(new PointF(78f, 70f), new PointF(66f, 64.7f), new PointF(54f, 68.7f), new PointF(50f, 70f));
        bookPath.CloseFigure();
        g.FillPath(goldBrush, bookPath);

        // Center spine line
        g.DrawLine(centerPen, 50f, 70.5f, 50f, 74f);

        g.Restore(state);
    }

    private static GraphicsPath GetRoundedRect(float x, float y, float w, float h, float r) {
        GraphicsPath path = new GraphicsPath();
        path.AddArc(x, y, r * 2, r * 2, 180, 90);
        path.AddArc(x + w - r * 2, y, r * 2, r * 2, 270, 90);
        path.AddArc(x + w - r * 2, y + h - r * 2, r * 2, r * 2, 0, 90);
        path.AddArc(x, y + h - r * 2, r * 2, r * 2, 90, 90);
        path.CloseFigure();
        return path;
    }

    public static void GenerateAll(string baseFolder) {
        // 1. Icon.png (512x512)
        using (Bitmap bmp = new Bitmap(512, 512)) {
            using (Graphics g = Graphics.FromImage(bmp)) {
                ConfigureGraphics(g);
                RenderIcon(g, 26, 26, 460, false);
            }
            bmp.Save(baseFolder + "\\icon.png", ImageFormat.Png);
        }

        // 2. Favicon.png (32x32)
        using (Bitmap bmp = new Bitmap(32, 32)) {
            using (Graphics g = Graphics.FromImage(bmp)) {
                ConfigureGraphics(g);
                RenderIcon(g, 1, 1, 30, false);
            }
            bmp.Save(baseFolder + "\\favicon.png", ImageFormat.Png);
        }

        // 3. Logo-horizontal-light.png (1200x300)
        using (Bitmap bmp = new Bitmap(1200, 300)) {
            using (Graphics g = Graphics.FromImage(bmp)) {
                ConfigureGraphics(g);
                RenderIcon(g, 40, 30, 240, false);
                DrawText(g, "LexDomus", "HOME OF LEGAL CAREERS", 320, 145, 326, 210, Navy, TextLightTag);
            }
            bmp.Save(baseFolder + "\\logo-horizontal-light.png", ImageFormat.Png);
        }

        // 4. Logo-horizontal-dark.png (1200x300)
        using (Bitmap bmp = new Bitmap(1200, 300)) {
            using (Graphics g = Graphics.FromImage(bmp)) {
                ConfigureGraphics(g);
                RenderIcon(g, 40, 30, 240, true);
                DrawText(g, "LexDomus", "HOME OF LEGAL CAREERS", 320, 145, 326, 210, Color.White, TextDarkTag);
            }
            bmp.Save(baseFolder + "\\logo-horizontal-dark.png", ImageFormat.Png);
        }

        // 5. Logo-compact-light.png (600x450)
        using (Bitmap bmp = new Bitmap(600, 450)) {
            using (Graphics g = Graphics.FromImage(bmp)) {
                ConfigureGraphics(g);
                RenderIcon(g, 175, 30, 250, false);
                DrawTextCentered(g, "LexDomus", "HOME OF LEGAL CAREERS", 300, 325, 300, 375, Navy, TextLightTag);
            }
            bmp.Save(baseFolder + "\\logo-compact-light.png", ImageFormat.Png);
        }

        // 6. Logo-compact-dark.png (600x450)
        using (Bitmap bmp = new Bitmap(600, 450)) {
            using (Graphics g = Graphics.FromImage(bmp)) {
                ConfigureGraphics(g);
                RenderIcon(g, 175, 30, 250, true);
                DrawTextCentered(g, "LexDomus", "HOME OF LEGAL CAREERS", 300, 325, 300, 375, Color.White, TextDarkTag);
            }
            bmp.Save(baseFolder + "\\logo-compact-dark.png", ImageFormat.Png);
        }
    }

    private static void ConfigureGraphics(Graphics g) {
        g.SmoothingMode = SmoothingMode.AntiAlias;
        g.InterpolationMode = InterpolationMode.HighQualityBicubic;
        g.PixelOffsetMode = PixelOffsetMode.HighQuality;
        g.TextRenderingHint = TextRenderingHint.AntiAlias;
        g.Clear(Color.Transparent);
    }

    private static void DrawText(Graphics g, string mainText, string tagText, float mainX, float mainY, float tagX, float tagY, Color mainCol, Color tagCol) {
        Font mainFont = GetTextFont(96, FontStyle.Bold);
        Font tagFont = GetTextFont(30, FontStyle.Bold);

        using (Brush mainBrush = new SolidBrush(mainCol)) {
            g.DrawString(mainText, mainFont, mainBrush, mainX, mainY - 30);
        }
        using (Brush tagBrush = new SolidBrush(tagCol)) {
            g.DrawString(tagText, tagFont, tagBrush, tagX, tagY);
        }
    }

    private static void DrawTextCentered(Graphics g, string mainText, string tagText, float centerX, float mainY, float tagCenterX, float tagY, Color mainCol, Color tagCol) {
        Font mainFont = GetTextFont(80, FontStyle.Bold);
        Font tagFont = GetTextFont(25, FontStyle.Bold);

        StringFormat format = new StringFormat();
        format.Alignment = StringAlignment.Center;

        using (Brush mainBrush = new SolidBrush(mainCol)) {
            g.DrawString(mainText, mainFont, mainBrush, centerX, mainY, format);
        }
        using (Brush tagBrush = new SolidBrush(tagCol)) {
            g.DrawString(tagText, tagFont, tagBrush, tagCenterX, tagY, format);
        }
    }

    private static Font GetTextFont(float size, FontStyle style) {
        string[] fonts = { "Plus Jakarta Sans", "Inter", "Manrope", "Segoe UI", "Arial" };
        foreach (string fontName in fonts) {
            try {
                using (Font f = new Font(fontName, size, style)) {
                    if (f.Name.Equals(fontName, StringComparison.OrdinalIgnoreCase)) {
                        return new Font(fontName, size, style);
                    }
                }
            } catch {}
        }
        return new Font("Segoe UI", size, style);
    }
}
"@

Add-Type -TypeDefinition $source -ReferencedAssemblies System.Drawing
[LogoGenerator]::GenerateAll("c:\Users\conne\Downloads\Landing page\logo")
Write-Host "PNG logos successfully generated in c:\Users\conne\Downloads\Landing page\logo"

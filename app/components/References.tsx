const references = [
    { id: 1, text: "Ignatian Discernment in Decision-Making | PDF | Ignatius Of Loyola", url: "https://www.scribd.com/document/352173445/The-Art-of-Decision-Making" },
    { id: 2, text: "Some Ignatian principles for making prayerful decisions", url: "https://www.marquette.edu/faith/ignatian-principles-for-making-decisions.php" },
    { id: 3, text: "What is Ignatian Discernment? - Marquette University", url: "https://www.marquette.edu/mission-ministry/explore/ignatian-discernment.php" },
    { id: 4, text: "Discernment and Decision making – two good choices - FCJ Blog", url: "https://fcjsisters.wordpress.com/2017/11/08/discernment-and-decision-making-two-good-choices/" },
    { id: 5, text: "Ignatian Discernment in Career Decisions: Using St. Ignatius' Method", url: "https://catholicprofessionals.net/blog/using-ignatian-discernment-to-make-career-decisions/" },
    { id: 6, text: "An Approach to Good Choices - IgnatianSpirituality.com", url: "https://www.ignatianspirituality.com/making-good-decisions/an-approach-to-good-choices/" },
    { id: 7, text: "An Ignatian Framework for Making a Decision", url: "https://www.ignatianspirituality.com/making-good-decisions/an-approach-to-good-choices/an-ignatian-framework-for-making-a-decision/" },
    { id: 8, text: "Discernment - Office of Ignatian Spirituality", url: "https://www.jesuitseastois.org/discernment" },
    { id: 9, text: "GIÁO LÝ VỀ PHÂN ĐỊNH - Hội đồng Giám mục Việt Nam", url: "https://hdgmvietnam.com/chi-tiet/tiep-kien-chung-07-9-2022-mot-vi-du-phan-dinh-cua-thanh-inhaxio-46472" },
    { id: 10, text: "Discernment & The Interior Life - Ignatian Retreats", url: "https://www.ignatianretreats.com/post/discernment-the-interior-life" },
    { id: 11, text: "Ignatius Loyola and Decision-Making - The Way", url: "https://www.theway.org.uk/back/s024King.pdf" },
    { id: 12, text: "Chú giải các quy tắc nhận định thần loại của Thánh I-Nhã", url: "https://www.slideshare.net/slideshow/ch-giai-cac-quy-tc-nhn-nh-thn-loai-cua-thanh-inha10590712092019/204774558" },
    { id: 13, text: "Some principles for making prayerful decisions - St Bride's Liverpool", url: "https://stbridesliverpool.org.uk/blog/2015/10/24/some-principles-for-making-prayerful-decisions" },
    { id: 14, text: "Ignatian Indifference and Today's Spirituality - Xavier University", url: "https://www.xavier.edu/mission-identity/programs/supporting-presidential-leadership1/ignatian-indifference-and-todays-spirituality-robert-e.-doud.pdf" },
    { id: 15, text: "What is the difference between stoicism and apathy? - Reddit", url: "https://www.reddit.com/r/Stoicism/comments/c1hdcd/what_is_the_difference_between_stoicism_and_apathy/" },
    { id: 16, text: "Stoicism, 'Indifferents,' and Generosity – by Matthew Sharpe", url: "https://modernstoicism.com/stoicism-indifferents-and-generosity-by-matthew-sharpe/" },
    { id: 17, text: "Ignatian Indifference - Experimental Theology", url: "http://experimentaltheology.blogspot.com/2019/02/ignatian-indifference.html" },
    { id: 18, text: "What is Ignatian leadership? | Discerning Leadership Program", url: "https://discerningleadership.org/news/what-is-ignatian-leadership/" },
    { id: 19, text: "Discernment Resources - God In All Things", url: "https://godinallthings.com/discernment/" },
    { id: 20, text: "Ignatian Discernment Process Explained | PDF - Scribd", url: "https://www.scribd.com/doc/228781810/Ignatian-Discernment-Process" },
    { id: 21, text: "Applying St. Ignatius' Rules of Discernment to Recovery: Part One", url: "https://catholicinrecovery.com/applying-st-ignatius-rules-of-discernment-to-recovery-part-one/" },
    { id: 22, text: "Chú giải các quy tắc nhận định thần loại của Thánh I-Nhã - Linh Thao", url: "https://linhthao.net/wp-content/uploads/2014/03/NDTL-Toner.pdf" },
    { id: 23, text: "Three Circumstances for Making a Decision - IgnatianSpirituality.com", url: "https://www.ignatianspirituality.com/making-good-decisions/an-approach-to-good-choices/three-circumstances-for-making-a-decision/" },
    { id: 24, text: "Making Good Decisions: Using the Ignatian Discernment Approach", url: "https://streamsgrace.com/wp-content/uploads/2018/05/11-Steps-for-Making-a-Decision-Following-the-Ignatian-Method-1.pdf" },
    { id: 25, text: "11 Steps for Making a Decision: the Ignatian Method", url: "https://karen-marsh.squarespace.com/s/11-Steps-for-Making-a-Decision-Ignatian-method.pdf" },
    { id: 26, text: "Decision-Making And The Five Steps - Orientations Vol 2", url: "https://orientations.jesuits.ca/chapter27.html" },
    { id: 27, text: "How I Use Ignatian Discernment to Help Make Decisions Big and Small", url: "https://bustedhalo.com/ministry-resources/how-i-use-ignatian-discernment-to-help-make-decisions-big-and-small/" },
    { id: 28, text: "Four Ways the Examen Helps in Discernment as a Couple", url: "https://www.ignatianspirituality.com/four-ways-examen-helps-discernment-as-a-couple/" },
    { id: 29, text: "Discernment: the good, the bad … the Ignatian - Thinking Faith", url: "https://www.thinkingfaith.org/articles/discernment-good-bad-%E2%80%A6-ignatian" },
    { id: 30, text: "11 steps to Ignatian contemplation | FOCUS", url: "https://focus.org/wp-content/uploads/2024/10/11-steps-to-ignatian-contemplation.pdf" },
    { id: 31, text: "How to Pray: A Step-by-Step Guide to Ignatian Contemplation", url: "https://focus.org/posts/how-to-pray-a-step-by-step-guide-to-ignatian-contemplation/" },
    { id: 32, text: "The Difference Between Choice and Discernment", url: "https://www.ncregister.com/blog/choice-and-discernment" },
    { id: 33, text: "Discernment as a Tool for Decision-Making - Georgetown", url: "https://berkleycenter.georgetown.edu/responses/discernment-as-a-tool-for-decision-making" },
    { id: 34, text: "Secular discernment: A process of individual unlearning and collective relearning", url: "https://www.researchgate.net/publication/361830064" },
    { id: 35, text: "Discernment in management and organizations - JMSR", url: "https://www.iamsr.org/wp-content/uploads/2021/08/Miller-Discernment-in-management-organizations-JMSR-2020.pdf" },
    { id: 36, text: "Discernment versus Decision Making - CAC.org", url: "https://cac.org/daily-meditations/discernment-versus-decision-making-2018-05-31/" },
    { id: 37, text: "The Ignatian Discernment Approach in Building the Identity", url: "https://ejournal.stftws.ac.id/index.php/spet/article/download/776/344" },
    { id: 38, text: "The Options for Identity-Discernment in a Secular Age", url: "https://churchlifejournal.nd.edu/articles/what-are-the-options-for-authentic-identity-discernment-in-a-secular-age/" },
    { id: 39, text: "Everyday Ignatian: How St. Ignatius Helped Me Become a Less Anxious Decision Maker", url: "https://www.jesuits.org/stories/everyday-ignatian-how-st-ignatius-helped-me-become-a-less-anxious-decision-maker/" },
    { id: 40, text: "Does God Care About my Job or Where I Work?", url: "https://spiritualdirection.com/2011/01/13/does-god-care-about-my-job-or-where-i-work" },
    { id: 41, text: "Phương pháp ra quyết định nhóm theo linh đạo I-Nhã", url: "https://ttmucvusaigon.org/phuong-phap-ra-quyet-dinh-nhom-theo-linh-dao-i-nha" },
    { id: 42, text: "Discernment in Decision-making for Sustainable Church Health", url: "https://jehe.globethics.net/article/download/6894/6038/13426" },
    { id: 43, text: "From Ego to God: Bridging Secular Wisdom and Ignatian Discernment", url: "https://godinallthings.com/2024/08/05/from-ego-to-god-bridging-secular-wisdom-and-ignatian-discernment/" },
];

export default function References() {
    return (
        <section className="references-section">
            <h2>Nguồn Trích Dẫn</h2>
            <ol>
                {references.map((ref) => (
                    <li key={ref.id}>
                        {ref.text},{" "}
                        <a href={ref.url} target="_blank" rel="noopener noreferrer">
                            {ref.url}
                        </a>
                    </li>
                ))}
            </ol>
        </section>
    );
}
